package main

import "time"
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
