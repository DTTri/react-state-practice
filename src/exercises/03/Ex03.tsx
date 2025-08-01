import { useState } from "react";
import "./style.css";

type ValidationFieldType = "email";

interface FormData {
  personal: {
    name: string;
    email: string;
  };
  address: {
    street: string;
    city: string;
  };
  preferences: {
    notifications: boolean;
  };
}

interface FormErrors {
  personal?: {
    name?: string;
    email?: string;
  };
  address?: {
    street?: string;
    city?: string;
  };
}

interface FormState {
  step: number;
  data: FormData;
  errors: FormErrors;
  status: "editing" | "submitting" | "submitted";
}

function validateField(
  value: string,
  type: ValidationFieldType
): string | null {
  if (!value) return "This field is required";

  switch (type) {
    case "email":
      return /\S+@\S+\.\S+/.test(value) ? null : "Invalid email format";
    default:
      return null;
  }
}

function FormWizard() {
  const [form, setForm] = useState<FormState>({
    step: 1,
    data: {
      personal: { name: "", email: "" },
      address: { street: "", city: "" },
      preferences: { notifications: false },
    },
    errors: {},
    status: "editing",
  });

  function handleFieldChange(
    section: keyof FormData,
    field: string,
    value: string | boolean
  ): void {
    setForm((form) => ({
      ...form,
      data: {
        ...form.data,
        [section]: {
          ...form.data[section],
          [field]: value,
        },
      },
    }));
  }

  function validateStep(step: number): FormErrors {
    const errors: FormErrors = {};

    switch (step) {
      case 1: {
        if (!form.data.personal.name.trim()) {
          errors.personal = { ...errors.personal, name: "Name is required" };
        } else if (form.data.personal.name.trim().length < 2) {
          errors.personal = {
            ...errors.personal,
            name: "Name must be at least 2 characters",
          };
        }

        const emailError = validateField(form.data.personal.email, "email");
        if (emailError) {
          errors.personal = { ...errors.personal, email: emailError };
        }
        break;
      }

      case 2: {
        if (!form.data.address.street.trim()) {
          errors.address = { ...errors.address, street: "Street is required" };
        }
        if (!form.data.address.city.trim()) {
          errors.address = { ...errors.address, city: "City is required" };
        }
        break;
      }
    }

    return errors;
  }

  function handleNextStep(): void {
    const errors = validateStep(form.step);

    if (Object.keys(errors).length === 0) {
      setForm((f) => ({
        ...f,
        step: f.step + 1,
        errors: {},
      }));
    } else {
      setForm((f) => ({
        ...f,
        errors,
      }));
    }
  }

  function handlePrevStep(): void {
    setForm((f) => ({
      ...f,
      step: f.step - 1,
      errors: {},
    }));
  }

  function handleSubmit(): void {
    console.log(form.data);
    setForm((f) => ({ ...f, status: "submitting" }));
    setTimeout(() => {
      setForm((f) => ({ ...f, status: "submitted" }));
      alert("Form submitted successfully!");
    }, 1000);
  }

  function renderStep() {
    switch (form.step) {
      case 1:
        return (
          <div className="form-step">
            <h2>Personal Information</h2>
            <div className="form-field">
              <label>Name:</label>
              <input
                type="text"
                value={form.data.personal.name}
                onChange={(e) =>
                  handleFieldChange("personal", "name", e.target.value)
                }
              />
              {form.errors.personal?.name && (
                <div className="error">{form.errors.personal.name}</div>
              )}
            </div>
            <div className="form-field">
              <label>Email:</label>
              <input
                type="email"
                value={form.data.personal.email}
                onChange={(e) =>
                  handleFieldChange("personal", "email", e.target.value)
                }
              />
              {form.errors.personal?.email && (
                <div className="error">{form.errors.personal.email}</div>
              )}
            </div>
          </div>
        );
      case 2:
        return (
          <div className="form-step">
            <h2>Address</h2>
            <div className="form-field">
              <label>Street:</label>
              <input
                type="text"
                value={form.data.address.street}
                onChange={(e) =>
                  handleFieldChange("address", "street", e.target.value)
                }
              />
              {form.errors.address?.street && (
                <div className="error">{form.errors.address.street}</div>
              )}
            </div>
            <div className="form-field">
              <label>City:</label>
              <input
                type="text"
                value={form.data.address.city}
                onChange={(e) =>
                  handleFieldChange("address", "city", e.target.value)
                }
              />
              {form.errors.address?.city && (
                <div className="error">{form.errors.address.city}</div>
              )}
            </div>
          </div>
        );
      case 3:
        return (
          <div className="form-step">
            <h2>Preferences</h2>
            <div className="form-field checkbox">
              <label>
                <input
                  type="checkbox"
                  checked={form.data.preferences.notifications}
                  onChange={(e) =>
                    handleFieldChange(
                      "preferences",
                      "notifications",
                      e.target.checked
                    )
                  }
                />
                Receive notifications
              </label>
            </div>
          </div>
        );
    }
  }

  return (
    <div className="form-wizard">
      <div className="progress-bar">
        <div
          className="progress"
          style={{ width: `${(form.step / 3) * 100}%` }}
        />
      </div>

      <form onSubmit={(e) => e.preventDefault()}>
        {renderStep()}

        <div className="form-navigation">
          {form.step > 1 && (
            <button type="button" onClick={handlePrevStep}>
              Previous
            </button>
          )}
          {form.step < 3 ? (
            <button type="button" onClick={handleNextStep}>
              Next
            </button>
          ) : (
            <button
              type="button"
              onClick={handleSubmit}
              disabled={form.status === "submitting"}
            >
              {form.status === "submitting" ? "Submitting..." : "Submit"}
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

export default function Ex03() {
  return (
    <div className="container">
      <FormWizard />
    </div>
  );
}
