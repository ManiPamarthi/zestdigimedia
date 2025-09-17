import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import DataServices from "../../services/user-api";
import "./user-form.css";

export default function UserForm({ onClose }) {
  const validationSchema = Yup.object({
    name: Yup.string()
      .min(4, "Name must be at least 4 characters")
      .required("Name is required"),
    email: Yup.string()
      .email("Invalid email address")
      .required("Email is required"),
    phone: Yup.string()
      .matches(/^\d{10}$/, "Phone number must be 10 digits")
      .required("Phone number is required"),
    message: Yup.string()
      .min(10, "Message must be at least 10 characters")
      .required("Message is required"),
  });

  return (
    <div
      className="modal-overlay"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-box">
        <button className="close-btn" onClick={onClose}>
          &times;
        </button>

        <Formik
          initialValues={{
            name: "",
            email: "",
            phone: "",
            message: "",
          }}
          validationSchema={validationSchema}
          onSubmit={async (values, { resetForm }) => {
            try {
              const res = await DataServices.createUser(values);
              console.log(res.data);
              alert("Form submitted successfully!");
              resetForm();
              onClose();
            } catch (error) {
              console.error(error);
              alert("Something went wrong!");
            }
          }}
        >
          {() => (
            <Form>
              <label>Name</label>
              <Field name="name" type="text" placeholder="Your Name" />
              <ErrorMessage
                name="name"
                component="div"
                className="error-message"
              />

              <label>Email address</label>
              <Field name="email" type="email" placeholder="Your Email" />
              <ErrorMessage
                name="email"
                component="div"
                className="error-message"
              />

              <label>Phone number</label>
              <Field name="phone" type="number" placeholder="Phone Number" />
              <ErrorMessage
                name="phone"
                component="div"
                className="error-message"
              />

              <label>Message</label>
              <Field
                name="message"
                as="textarea"
                placeholder="Write your message"
              />
              <ErrorMessage
                name="message"
                component="div"
                className="error-message"
              />

              <button type="submit">Submit</button>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
}
