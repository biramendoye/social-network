package image

import (
	"errors"
	"fmt"
	"io"
	"mime/multipart"
	"net/http"
	"os"
	"social-network/internal/validator"
	"strings"

	"github.com/gofrs/uuid"
)

var (
	ErrUnprocessableImage = errors.New("unable to process the file")
	ErrInvalidImageType   = errors.New("invalid image type : only jpg, png, gif are allowed")
)

func SaveImage(filename, folder string, file multipart.File) error {
	out, err := os.Create(folder + filename)
	if err != nil {
		return err
	}
	defer out.Close()

	_, err = io.Copy(out, file)
	if err != nil {
		return err
	}

	return nil
}

func GenerateImageName(fileHeader *multipart.FileHeader) (string, error) {
	uniqueID, err := uuid.NewV7()
	if err != nil {
		return "", err
	}

	filename := strings.ReplaceAll(uniqueID.String(), "-", "")
	fileExtension := strings.Split(fileHeader.Filename, ".")[1]

	return fmt.Sprintf("%s.%s", filename, fileExtension), nil
}

func ProcessImage(file multipart.File, fileHeader *multipart.FileHeader, folder string) (string, error) {
	buf := make([]byte, 512)
	_, err := file.Read(buf)
	if err != nil {
		return "", ErrUnprocessableImage
	}

	mimeType := http.DetectContentType(buf)
	if ok := validator.In(mimeType, "image/jpeg", "image/jpg", "image/gif", "image/png"); !ok {
		return "", ErrInvalidImageType
	}

	file.Seek(0, io.SeekStart)

	filename, err := GenerateImageName(fileHeader)
	if err != nil {
		return "", err
	}

	err = os.MkdirAll(folder, os.ModePerm)
	if err != nil {
		return "", err
	}

	err = SaveImage(filename, folder, file)

	return filename, err

}
