import { useState } from "react";
const JOBS = {
  Accounting: ["Accountant", "Auditor", "Financial Analyst"],
  IT: ["Developer", "System Administrator", "QA Tester"],
  Marketing: ["Marketing Officer", "Content Creator", "SEO Specialist"],
};
const GENDERS = ["Male", "Female", "Others"];
const HOBBIES = ["Music", "Movies", "Plastic Model"];
const DEFAULTS = {
  username: "johndoe",
  firstname: "John",
  lastname: "Doe",
  gender: "Male",
  hobbies: ["Music", "Movies"],
  department: "Accounting",
  job: "Accountant",
};

const css = `
.reg { max-width: 560px; margin: 32px auto; padding: 24px; font-family: system-ui, sans-serif; border: 1px solid #ccd; border-radius: 8px; }
.reg h2 { margin-top: 0; }
.reg .row { display: grid; grid-template-columns: 130px 1fr; align-items: center; margin-bottom: 12px; gap: 8px; }
.reg input:not([type=radio]):not([type=checkbox]), .reg select { padding: 6px; max-width: 260px; }
.reg .options { display: flex; flex-wrap: wrap; gap: 12px; }
.reg .actions { display: flex; justify-content: flex-end; gap: 8px; border-top: 1px solid #ccd; padding-top: 16px; }
.reg button { padding: 8px 18px; border-radius: 6px; border: 1px solid #888; cursor: pointer; background: #ddd; color: #222; }
.reg button[type=submit] { background: #0000e0; border-color: #0000e0; color: #fff; }
`;

export default function UserRegistration() {
  const [form, setForm] = useState(DEFAULTS);
  const [submitted, setSubmitted] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleDepartment = (e) => {
    const department = e.target.value;
    setForm((prev) => ({ ...prev, department, job: JOBS[department][0] }));
  };

  const handleHobby = (e) => {
    const { value, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      hobbies: checked
        ? [...prev.hobbies, value]
        : prev.hobbies.filter((h) => h !== value),
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(form);
  };

  const handleReset = () => {
    setForm(DEFAULTS);
    setSubmitted(null);
  };

  return (
    <div className="reg">
      <style>{css}</style>
      <h2>User Registration</h2>

      <form onSubmit={handleSubmit}>
        {["username", "firstname", "lastname"].map((field) => (
          <div className="row" key={field}>
            <label htmlFor={field}>{field[0].toUpperCase() + field.slice(1)}</label>
            <input id={field} name={field} value={form[field]} onChange={handleChange} />
          </div>
        ))}

        <div className="row">
          <span>Gender</span>
          <div className="options">
            {GENDERS.map((g) => (
              <label key={g}>
                <input type="radio" name="gender" value={g} checked={form.gender === g} onChange={handleChange} /> {g}
              </label>
            ))}
          </div>
        </div>

        <div className="row">
          <span>Hobbies</span>
          <div className="options">
            {HOBBIES.map((h) => (
              <label key={h}>
                <input type="checkbox" value={h} checked={form.hobbies.includes(h)} onChange={handleHobby} /> {h}
              </label>
            ))}
          </div>
        </div>

        <div className="row">
          <label htmlFor="department">Department</label>
          <select id="department" value={form.department} onChange={handleDepartment}>
            {Object.keys(JOBS).map((d) => <option key={d}>{d}</option>)}
          </select>
        </div>

        <div className="row">
          <label htmlFor="job">Job Position</label>
          <select id="job" name="job" value={form.job} onChange={handleChange}>
            {JOBS[form.department].map((j) => <option key={j}>{j}</option>)}
          </select>
        </div>

        <div className="actions">
          <button type="button" onClick={handleReset}>Reset</button>
          <button type="submit">Submit</button>
        </div>
      </form>

      {submitted && (
        <div style={{ marginTop: 20 }}>
          {[
            ["Username", submitted.username],
            ["Firstname", submitted.firstname],
            ["Lastname", submitted.lastname],
            ["Gender", submitted.gender],
            ["Hobbies", submitted.hobbies.join(", ") || "None"],
            ["Department", submitted.department],
            ["Job", submitted.job],
          ].map(([label, value]) => (
            <div className="row" key={label}>
              <span>{label}</span>
              <span>{value}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
