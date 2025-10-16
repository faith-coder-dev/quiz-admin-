import React, { useState } from "react";

function QuestionItem({ question, onDelete, onUpdate }) {
  const [selectedOption, setSelectedOption] = useState("");
  const [showAnswer, setShowAnswer] = useState(false);
  const [feedback, setFeedback] = useState("");

  function handleSubmitAnswer() {
    if (selectedOption === question.answer) {
      setFeedback("Correct! Great job!");
    } else {
      setFeedback("Incorrect. Try again!");
    }
  }

  function handleShowAnswer() {
    setShowAnswer(!showAnswer);
  }

  
  function handleDelete() {
    fetch(`http://localhost:4000/questions/${question.id}`, {
      method: "DELETE",
    }).then(() => onDelete(question.id));
  }

  return (
    <div className="question-card">
      <h3>{question.question}</h3>

    
      <ul className="options">
        {question.options.map((option, index) => (
          <li key={index}>
            <label>
              <input
                type="radio"
                name={`q-${question.id}`}
                value={option}
                checked={selectedOption === option}
                onChange={(e) => setSelectedOption(e.target.value)}
              />
              {option}
            </label>
          </li>
        ))}
      </ul>

     
      <div className="buttons">
        <button onClick={handleSubmitAnswer} className="submit-btn">
          Submit Answer
        </button>
        <button onClick={handleShowAnswer} className="show-btn">
          {showAnswer ? "Hide Correct Answer" : "Show Correct Answer"}
        </button>
        <button onClick={handleDelete} className="delete-btn">
          Delete
        </button>
      </div>

    
      {feedback && <p className="feedback">{feedback}</p>}
      {showAnswer && <p className="correct-answer">Correct Answer: {question.answer}</p>}
    </div>
  );
}

export default QuestionItem;
