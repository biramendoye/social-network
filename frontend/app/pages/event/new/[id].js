import AllScript from "@/components/AllScript";
import Header from "@/components/Header";
import EventForm from "@/components/NewEvent";
import { useRouter } from "next/router";
import React, { useState } from "react";
import Cookies from "js-cookie";

export default function Invitation() {
  const router = useRouter();
  console.log("++++ ", router.query.id);
  // console.log("--------id-------", id)
  let [formData, setFormData] = useState({
    eventName: "",
    eventDescription: "",
    eventDate: "",
    attendance: "going",
    groupId: "", // Nouveau champ pour l'assistance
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
        let url = window.location.href;
        let id = url.match(/\d+$/)[0];
        formData.groupId = id;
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
  return (
    <>
      <AllScript />
      <Header />
      <AllScript />
      <>
        {/* Main Content start */}
        <main className="main-content">
          <div className="container">
            <div className="row">
              <div className="col-xl-3 col-lg-4">
                <div className="d-block d-lg-none">
                  <button className="button profile-active mb-4 mb-lg-0 d-flex align-items-center gap-2">
                    <i className="material-symbols-outlined mat-icon"> tune </i>
                    <span>My profile</span>
                  </button>
                </div>
                <div className="profile-sidebar cus-scrollbar p-5">
                  <div className="d-block d-lg-none position-absolute end-0 top-0">
                    <button className="button profile-close">
                      <i className="material-symbols-outlined mat-icon fs-xl">
                        {" "}
                        close{" "}
                      </i>
                    </button>
                  </div>

                  <ul className="profile-link mt-7 mb-7 pb-7">
                    <li>
                      <a href="/" className="d-flex gap-4">
                        <i className="material-symbols-outlined mat-icon">
                          {" "}
                          home{" "}
                        </i>
                        <span>Home</span>
                      </a>
                    </li>
                    <li>
                      <a href="/allfriend" className="d-flex gap-4">
                        <i className="material-symbols-outlined mat-icon">
                          {" "}
                          person{" "}
                        </i>
                        <span>People</span>
                      </a>
                    </li>
                    <li>
                      <a href="/group" className="d-flex gap-4">
                        <i className="material-symbols-outlined mat-icon">
                          {" "}
                          group{" "}
                        </i>
                        <span>Group</span>
                      </a>
                    </li>
                    <li>
                      <a href="/group/new" className="d-flex gap-4">
                        <i className="material-symbols-outlined mat-icon">
                          {" "}
                          group_add{" "}
                        </i>
                        <span>New Group</span>
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="col-xl-9 col-lg-8">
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
                              <label htmlFor="groupDescription">
                                Description event
                              </label>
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
                            <button
                              type="submit"
                              className="btn btn-primary m-4"
                            >
                              submit
                            </button>
                          </form>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </>
      <AllScript />
      <AllScript />
    </>
  );
}
