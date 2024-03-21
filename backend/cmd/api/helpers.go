package main

import (
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"net/http"
	"social-network/internal/data"
	"social-network/internal/image"
	"strconv"
	"strings"
	"time"
)

type envelope map[string]interface{}

func (app *application) writeJSON(w http.ResponseWriter, status int, data envelope, headers http.Header) error {
	js, err := json.MarshalIndent(data, "", "\t")
	if err != nil {
		return err
	}
	js = append(js, '\n')

	for key, value := range headers {
		w.Header()[key] = value
	}

	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(status)
	w.Write(js)

	return nil
}

func (app *application) readJSON(w http.ResponseWriter, r *http.Request, destination interface{}) error {
	maxBytes := 1_048_576 //1MB
	r.Body = http.MaxBytesReader(w, r.Body, int64(maxBytes))

	dec := json.NewDecoder(r.Body)
	dec.DisallowUnknownFields()

	err := dec.Decode(destination)

	if err != nil {
		var (
			syntaxError           *json.SyntaxError
			unmarshalTypeError    *json.UnmarshalTypeError
			invalidUnmarshalError *json.InvalidUnmarshalError
		)

		switch {
		case errors.As(err, &syntaxError):
			return fmt.Errorf("body contains badly-formed JSON (at character %d)", syntaxError.Offset)
		case errors.Is(err, io.ErrUnexpectedEOF):
			return errors.New("boody contains badly-formed JSON")
		case errors.As(err, &unmarshalTypeError):
			if unmarshalTypeError.Field != "" {
				return fmt.Errorf("body contains incorrect JSON type for field %q", unmarshalTypeError.Field)
			}
			return fmt.Errorf("body contains incorrect JSON type (at character %d)", unmarshalTypeError.Offset)

		case errors.Is(err, io.EOF):
			return errors.New("boody must not be empty")
		case strings.HasPrefix(err.Error(), "json: unknown field "):
			fieldName := strings.TrimPrefix(err.Error(), "json: unknown field ")
			return fmt.Errorf("body contains unknown key %s", fieldName)
		case err.Error() == "http: request body too large":
			return fmt.Errorf("body must not be larger than %d bytes", maxBytes)
		case errors.As(err, &invalidUnmarshalError):
			panic(err)
		default:
			return err
		}
	}

	err = dec.Decode(&struct{}{})
	if err != io.EOF {
		return errors.New("body must only contains a single JSON value")
	}
	return nil
}

// func (app *application) readInt(qs url.Values, key string, defaultValue int, v *validator.Validator) int {
// 	s := qs.Get(key)
// 	if s == "" {
// 		return defaultValue
// 	}

// 	i, err := strconv.Atoi(s)
// 	if err != nil {
// 		v.AddError(key, "must be an integer value")
// 		return defaultValue
// 	}
// 	return i
// }

func (app *application) handleFileUpload(r *http.Request, key string) (string, error) {
	file, header, err := r.FormFile(key)
	if err != nil {
		switch {
		case errors.Is(err, http.ErrMissingFile):
			return "", nil
		default:
			return "", err
		}
	}
	defer file.Close()

	filename, err := image.ProcessImage(file, header, app.config.imagesFolder)
	if err != nil {
		return "", err
	}

	return filename, nil
}

/**
* Pour verifier si l'évenement est dans les temps.
* @date: Date debut évenement
* @jour: Nombre de jour évenement
* @bool: true si l'évenment n'a pas expirée.
 */
func Deadline(date time.Time, jours int) bool {
	dateActuelle := time.Now()
	dateLimite := date.Add(time.Duration(jours) * 24 * time.Hour)
	return dateActuelle.Before(dateLimite) || dateActuelle.Equal(dateLimite)
}

func (app *application) saveMessage(body string, receiver int, senderID int, messageType string) error {
	msg := &data.Message{
		Body:     body,
		Receiver: receiver,
		Sender:   senderID,
	}

	return app.models.Messages.Insert(msg, messageType)
}

// func (app *application) toJSON(msg *models.Message, userID int, isTyping bool) []byte {
// 	jsonData, _ := json.Marshal(map[string]interface{}{
// 		"success": true,
// 		"data": map[string]interface{}{
// 			"newUser":  userID,
// 			"message":  msg,
// 			"istyping": isTyping,
// 		},
// 	})
// 	return jsonData
// }

func (app *application) cleanIDs(str string) ([]int, error) {
	followerIDs := strings.Split(str[1:len(str)-1], ",")

	var output []int 

	for _, id := range followerIDs{
		n, err := strconv.Atoi(id)
		if err != nil{
			return nil, err 
		}

		output = append(output, n)
	}

	return output, nil
}