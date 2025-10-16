import React, { useState } from "react";

function NewQuestionForm({ onAddQuestion }) {
  const [formData, setFormData] = useState({
    question: "",
    options: ["", "", "", ""],
    answer: ""
  });

  function handleChange(e) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  function handleOptionChange(e, index) {
    const updatedOptions = [...formData.options];
    updatedOptions[index] = e.target.value;
    setFormData({ ...formData, options: updatedOptions });
  }

  function handleSubmit(e) {
    e.preventDefault();

    fetch("http://localhost:4000/questions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData)
    })
      .then((res) => res.json())
      .then((newQuestion) => {
        onAddQuestion(newQuestion);
        setFormData({
          question: "",
          options: ["", "", "", ""],
          answer: ""
        });
      });
  }

  return (
    <form onSubmit={handleSubmit} className="new-question-form">
      <h2>Add a New Question</h2>

      <label>Question:</label>
      <input
        type="text"
        name="question"
        value={formData.question}
        onChange={handleChange}
        required
      />

      <label>Options:</label>
      {formData.options.map((opt, i) => (
        <input
          key={i}
          type="text"
          value={opt}
          onChange={(e) => handleOptionChange(e, i)}
          placeholder={`Option ${i + 1}`}
          required
        />
      ))}

      <label>Correct Answer:</label>
      <input
        type="text"
        name="answer"
        value={formData.answer}
        onChange={handleChange}
        required
      />

      <button type="submit">Add Question</button>
    </form>
  );
}

export default NewQuestionForm;
