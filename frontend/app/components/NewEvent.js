import React, { useState } from "react";
import { useRouter } from "next/router";
import Cookies from "js-cookie";

export default function EventForm({ id }) {
  // console.log("--------id-------", id)
  const router = useRouter();
  // let url = window.location.href
  //  id = url.match(/\d+$/)[0];
  let [formData, setFormData] = useState({
    eventName: "",
    eventDescription: "",
    eventDate: "",
    attendance: "going",
    groupId: id, // Nouveau champ pour l'assistance
  });

  const [formErrors, setFormErrors] = useState({
    eventName: "",
    eventDescription: "",
    eventDate: "",
    attendance: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = Cookies.get("token");
    if (validateForm()) {
      try {
        console.log("form data:", formData);
        const response = await fetch("http://localhost:11111/event/create", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: "Bearer " + token,
          },
          body: JSON.stringify(formData),
        });
        if (response.ok) {
          // Réinitialiser le formulaire
          // setFormData({
          //   eventName: '',
          //   eventDescription: '',
          //   eventDate: '',
          //   attendance: 'going',
          //   groupID: id // Réinitialiser l'assistance
          // });
          let event = await response.json();
          const eventURL = `/event/${event.event.id}`;
          router.push(eventURL);
        } else {
          if (response.status === 401) {
            router.push("/signin");
          } else {
            const error = await response.json();
            setError("erreur when parsing data");
          }
        }
      } catch (error) {
        console.error("Erreur lors de la soumission du formulaire :", error);
        setError("error when loading data");
      }
    }
  };

  const validateForm = () => {
    let valid = true;
    const errors = {};

    if (formData.eventName.trim() === "") {
      errors.eventName = "The name must be empty";
      valid = false;
    }

    if (formData.eventDescription.trim() === "") {
      errors.eventDescription = "The description must be empty.";
      valid = false;
    }

    if (formData.eventDate.trim() === "") {
      errors.eventDate = "Please select a date.";
      valid = false;
    }

    if (formData.attendance.trim() === "") {
      errors.attendance = "Please select your attendance.";
      valid = false;
    }

    setFormErrors(errors);
    return valid;
  };
  //console.log("form datet init::::::", formData)
  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div>
            {error != "" && (
              <div
                className="alert alert-danger alert-dismissible fade show"
                role="alert"
              >
                {error}
                <button
                  type="button"
                  className="btn-close"
                  data-bs-dismiss="alert"
                  aria-label="Close"
                ></button>
              </div>
            )}
            <div className="single-box p-5">
              <h5 className="card-title" style={{ color: "#ffff" }}>
                Create new event
              </h5>
              <form onSubmit={handleSubmit}>
                <div className="form-group m-4">
                  <label htmlFor="groupName">Name event</label>
                  <input
                    type="text"
                    className={`form-control ${
                      formErrors.eventName && "is-invalid"
                    }`}
                    id="eventName"
                    name="eventName"
                    value={formData.eventName}
                    onChange={handleChange}
                    placeholder="give un name for the event"
                  />
                  {formErrors.eventName && (
                    <div className="invalid-feedback">
                      {formErrors.eventName}
                    </div>
                  )}
                </div>
                <div className="form-group m-4">
                  <label htmlFor="groupDescription">Description event</label>
                  <textarea
                    className={`form-control ${
                      formErrors.eventDescription && "is-invalid"
                    }`}
                    id="eventDescription"
                    name="eventDescription"
                    value={formData.eventDescription}
                    onChange={handleChange}
                    rows="3"
                    placeholder="talk more about the event"
                  ></textarea>
                  {formErrors.eventDescription && (
                    <div className="invalid-feedback">
                      {formErrors.eventDescription}
                    </div>
                  )}
                </div>
                <div className="form-group m-4">
                  <label htmlFor="eventDate">Date and time</label>
                  <input
                    type="datetime-local"
                    className={`form-control ${
                      formErrors.eventDate && "is-invalid"
                    }`}
                    id="eventDate"
                    name="eventDate"
                    value={formData.eventDate}
                    onChange={handleChange}
                  />
                  {formErrors.eventDate && (
                    <div className="invalid-feedback">
                      {formErrors.eventDate}
                    </div>
                  )}
                </div>
                <div className="form-group m-4">
                  <label>Participate</label>
                  <div className="participate-choice">
                    <input
                      type="radio"
                      name="attendance"
                      id="going"
                      value="going"
                      checked={formData.attendance === "going"}
                      onChange={handleChange}
                    />
                    <label htmlFor="going">Going</label>
                    <input
                      type="radio"
                      name="attendance"
                      id="notGoing"
                      value="not_going"
                      checked={formData.attendance === "not_going"}
                      onChange={handleChange}
                    />
                    <label htmlFor="notGoing">Not Going</label>
                  </div>

                  {formErrors.attendance && (
                    <div className="invalid-feedback d-block">
                      {formErrors.attendance}
                    </div>
                  )}
                </div>
                <button type="submit" className="btn btn-primary m-4">
                  submit
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
