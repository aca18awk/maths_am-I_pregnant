import { type Dispatch, type SetStateAction } from "react";
import { QuestionArea, Question } from "../Form.style";
import { FormattedMessage } from "react-intl";

type MultiAnswerQuestionProps = {
  id: string;
  field: string[];
  choices: string[];
  onPress: Dispatch<SetStateAction<string[]>>;
  required?: boolean;
  disabled?: boolean;
};

export default function MultiAnswerQuestion({
  id,
  field,
  choices,
  onPress,
  required = false,
  disabled = false,
}: MultiAnswerQuestionProps) {
  const updateList = (value: string, ticked: boolean) => {
    if (ticked) {
      const newValue = [...field];
      newValue.push(value);
      onPress(newValue);
    } else {
      onPress(field.filter((el) => el !== value));
    }
  };
  return (
    <QuestionArea>
      <Question>
        <FormattedMessage id={id} />
      </Question>
      {choices.map((name) => (
        <label key={name} className="container">
          <input
            name={id}
            type="checkbox"
            value={name}
            onChange={(e) => updateList(e.target.value, e.target.checked)}
            disabled={disabled}
            required={required}
          />
          <span className="checkmark"></span>
          <FormattedMessage id={name} />
        </label>
      ))}
    </QuestionArea>
  );
}
