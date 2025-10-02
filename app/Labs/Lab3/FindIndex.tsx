import React from "react";

export default function FindIndex() {
  let numberArray1 = [1, 2, 4, 5, 6];
  let stringArray1 = ["string1", "string3"];

  const fourIndex = numberArray1.findIndex((a) => a === 4);
  const string3Index = stringArray1.findIndex((a) => a === "string3");
  return (
    <div>
      numberArray1 = {numberArray1}
      <br />
      stringArray1 = {stringArray1}
      <br />
    </div>
  );
}
