import { type Dispatch, type SetStateAction } from "react";
import { QuestionArea, Question } from "../Form.style";
import { FormattedMessage } from "react-intl";

type DateQuestionProps = {
  id: string;
  onPress: Dispatch<SetStateAction<Date | null>>;
  required?: boolean;
  disabled?: boolean;
};

export default function DateQuestion({
  id,
  onPress,
  required = false,
  disabled = false,
}: DateQuestionProps) {
  const setDate = (
    date: string,
    set: Dispatch<SetStateAction<Date | null>>
  ) => {
    if (date) set(new Date(date));
    else set(null);
  };
  return (
    <QuestionArea>
      <Question>
        <FormattedMessage id={id} />
      </Question>
      <input
        type="date"
        onChange={(e) => setDate(e.target.value, onPress)}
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
