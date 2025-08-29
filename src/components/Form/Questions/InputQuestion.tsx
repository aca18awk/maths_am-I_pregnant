import { type Dispatch, type SetStateAction } from "react";
import { QuestionArea, Question } from "../Form.style";
import { FormattedMessage } from "react-intl";

type InputQuestionProps = {
  id: string;
  onPress: Dispatch<SetStateAction<number | null>>;
  required?: boolean;
  disabled?: boolean;
};

export default function InputQuestion({
  id,
  onPress,
  required = false,
  disabled = false,
}: InputQuestionProps) {
  const setAnswer = (
    answer: string,
    set: Dispatch<SetStateAction<number | null>>
  ) => {
    if (answer) set(Number(answer));
    else set(null);
  };
  return (
    <QuestionArea>
      <Question>
        <FormattedMessage id={id} />
      </Question>
      <input
        type="number"
        onChange={(e) => setAnswer(e.target.value, onPress)}
        required={required}
        disabled={disabled}
        style={{
          backgroundColor: "transparent",
          color: "white",
          fontSize: "20px",
          border: "1px solid black",
          borderRadius: "5px",
          fontFamily: "Cond",
        }}
      />
    </QuestionArea>
  );
}
