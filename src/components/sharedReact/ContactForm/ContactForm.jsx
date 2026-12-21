import { useState } from "react";

import handleErrorModalClose from "./functions/handleErrorModalClose.js";
import handleSuccessModalClose from "./functions/handleSuccessModalClose.js";
import handleOnChange from "./functions/handleOnChange.js";
import submitForm from "./functions/submitForm.js";

import ErrorModal from "./Modals/ErrorModal";
import SubmitModal from "./Modals/SubmitModal";
import SuccessModal from "./Modals/SuccessModal";

import Input from "./Components/Input/Input.jsx";
import Textarea from "./Components/Textarea/Textarea.jsx";

import "./contactForm.scss";

// Formats digits as (780) 555-1234 while the user types.
const formatPhone = (value) => {
  const d = value.replace(/\D/g, "").slice(0, 10);
  if (d.length < 4) return d;
  if (d.length < 7) return `(${d.slice(0, 3)}) ${d.slice(3)}`;
  return `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}`;
};

// Shown when someone leaves a required field empty.
const emptyMessages = {
  firstName: "Please enter your first name",
  lastName: "Please enter your last name",
  phone: "Please enter your phone number",
  yourEmail: "Please enter your email address",
  comments: "Please tell us how we can help",
};

// Shown when someone leaves a field filled in incorrectly.
const invalidMessages = {
  phone: "Please enter a 10-digit phone number",
  yourEmail: "Please enter a valid email address",
};

const ContactForm = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    yourEmail: "",
    phone: "",
    comments: "",
    _wpcf7_unit_tag: "wpcf7-f546-948",
  });
  const [formStatus, setFormStatus] = useState({
    submitting: false,
    errorWarnDisplay: false,
    success: false,
    captachError: false,
    validationFailedError: false,
    timeOutError: false,
    unknownError: false,
    errors: [],
  });
  const [tooltips, setTooltips] = useState({});

  const setTooltip = (name, message) =>
    setTooltips((current) => ({ ...current, [name]: message }));

  // Runs when someone leaves a field.
  const checkField = ({ target }) => {
    if (!target.value.trim()) {
      setTooltip(target.name, emptyMessages[target.name]);
    } else if (!target.validity.valid) {
      setTooltip(target.name, invalidMessages[target.name]);
    }
  };

  // A tooltip takes priority over an error sent back by the server.
  const getError = (name) =>
    tooltips[name]
      ? { message: tooltips[name] }
      : formStatus.errors.find((error) => error.idref === name);

  return (
    <div className="contact-form">
      <form
        className="contact-form-fields"
        onSubmit={(event) =>
          submitForm(event, setFormStatus, formStatus, setFormData, formData)
        }
      >
        <fieldset
          onBlur={checkField}
          onChange={({ target }) => setTooltip(target.name, undefined)}
        >
          <Input
            handler={(event) => handleOnChange(event, setFormData, formData)}
            value={formData.firstName}
            label="First Name"
            id="firstName"
            type="text"
            size="half"
            placeholder="First Name"
            required={true}
            error={getError("firstName")}
          />
          <Input
            handler={(event) => handleOnChange(event, setFormData, formData)}
            value={formData.lastName}
            label="Last Name"
            id="lastName"
            type="text"
            size="half"
            placeholder="Last Name"
            required={true}
            error={getError("lastName")}
          />
          <Input
            handler={(event) =>
              setFormData({
                ...formData,
                phone: formatPhone(event.target.value),
              })
            }
            value={formData.phone}
            label="Phone Number"
            id="phone"
            type="tel"
            inputMode="tel"
            pattern="\(\d{3}\) \d{3}-\d{4}"
            title="Please enter a 10-digit phone number, e.g. (780) 555-1234"
            size="half"
            placeholder="(780) 555-1234"
            required={true}
            error={getError("phone")}
          />
          <Input
            handler={(event) => handleOnChange(event, setFormData, formData)}
            value={formData.yourEmail}
            label="Email"
            id="yourEmail"
            type="email"
            size="half"
            placeholder="Email"
            required={true}
            error={getError("yourEmail")}
          />
          <Textarea
            handler={(event) => handleOnChange(event, setFormData, formData)}
            value={formData.comments}
            label="Comments"
            id="comments"
            size="full"
            placeholder="Comments"
            required={true}
            rows="10"
            error={getError("comments")}
          />
        </fieldset>
        <div className="contact-form-fields-button">
          <button type="submit">Send Message</button>
        </div>
      </form>
      {formStatus.submitting && <SubmitModal />}
      {formStatus.success && (
        <SuccessModal
          handleSuccessModalClose={() =>
            handleSuccessModalClose(setFormStatus, formStatus, setFormData)
          }
        />
      )}
      {formStatus.errorWarnDisplay && (
        <ErrorModal
          handleErrorModalClose={() =>
            handleErrorModalClose(setFormStatus, formStatus)
          }
          errorMessages={formStatus.errors}
          validationFailedError={formStatus.validationFailedError}
          timeOutError={formStatus.timeOutError}
          unknownError={formStatus.unknownError}
        />
      )}
    </div>
  );
};

export default ContactForm;

