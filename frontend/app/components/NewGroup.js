import React, { useState } from "react";
import { useRouter } from "next/router";
import Cookies from "js-cookie";

export default function GroupForm() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    groupName: "",
    groupDescription: "",
  });

  const [formErrors, setFormErrors] = useState({
    groupName: "",
    groupDescription: "",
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
        const response = await fetch("http://localhost:11111/groups/create", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: "Bearer " + token,
          },
          body: JSON.stringify(formData),
        });
        if (response.ok) {
          // Réinitialiser le formulaire
          setFormData({
            groupName: "",
            groupDescription: "",
          });
          let group = await response.json();
          const groupURL = `/groupdetail/${group.group.id}`;
          router.push(groupURL);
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

    if (formData.groupName.trim() === "") {
      errors.groupName = "The name must be empty";
      valid = false;
    }

    if (formData.groupDescription.trim() === "") {
      errors.groupDescription = "The description must be empty.";
      valid = false;
    }

    setFormErrors(errors);
    return valid;
  };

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
                Create new group
              </h5>
              <form onSubmit={handleSubmit}>
                <div className="form-group m-4">
                  <label htmlFor="groupName">Name group</label>
                  <input
                    type="text"
                    className={`form-control ${
                      formErrors.groupName && "is-invalid"
                    }`}
                    id="groupName"
                    name="groupName"
                    value={formData.groupName}
                    onChange={handleChange}
                    placeholder="give un name for the group"
                  />
                  {formErrors.groupName && (
                    <div className="invalid-feedback">
                      {formErrors.groupName}
                    </div>
                  )}
                </div>
                <div className="form-group m-4">
                  <label htmlFor="groupDescription">Description group</label>
                  <textarea
                    className={`form-control ${
                      formErrors.groupDescription && "is-invalid"
                    }`}
                    id="groupDescription"
                    name="groupDescription"
                    value={formData.groupDescription}
                    onChange={handleChange}
                    rows="3"
                    placeholder="talk more about the group"
                  ></textarea>
                  {formErrors.groupDescription && (
                    <div className="invalid-feedback">
                      {formErrors.groupDescription}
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
