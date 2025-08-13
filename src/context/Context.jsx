import { createContext, useState } from "react";
import runChat from "../config/beast";

export const Context = createContext();

const ContextProvider = (props) => {
  const [input, setInput] = useState("");
  const [recentPrompts, setRecentPrompts] = useState("");
  const [prevPrompts, setPrevPrompts] = useState([]);
  const [showResult, setShowResult] = useState(false);
  const [loading, setLoading] = useState(false);
  const [resultData, setResultData] = useState("");

  const delayPara = (index, nextWord) => {
    setTimeout(() => {
      setResultData((prev) => prev + nextWord);
    }, 75 * index);
  };

  const onSent = async (prompt) => {
    const userPrompt = prompt || input;
    setResultData("");
    setLoading(true);
    setShowResult(true);
    setRecentPrompts(userPrompt);

    try {
      const response = await runChat(userPrompt);

      // Bold formatting for **text**
      let newResponse = "";
      let responseArray = response.split("**");
      for (let i = 0; i < responseArray.length; i++) {
        if (i % 2 === 0) {
          newResponse += responseArray[i];
        } else {
          newResponse += `<b>${responseArray[i]}</b>`;
        }
      }

      // Replace * with <br> and animate word by word
      let formattedResponse = newResponse.split("*").join("</br>");
      let newResponseArray = formattedResponse.split(" ");
      newResponseArray.forEach((word, i) => {
        delayPara(i, word + " ");
      });

      // Save to history
      setPrevPrompts((prev) => [...prev, userPrompt]);
    } catch (error) {
      setResultData("Error: Unable to get response.");
      console.error("Chat API error:", error);
    }

    setLoading(false);
    setInput("");
  };

  const contextValue = {
    prevPrompts,
    setPrevPrompts,
    onSent,
    setRecentPrompts,
    recentPrompts,
    showResult,
    loading,
    resultData,
    input,
    setInput,
  };

  return (
    <Context.Provider value={contextValue}>
      {props.children}
    </Context.Provider>
  );
};

export default ContextProvider;
