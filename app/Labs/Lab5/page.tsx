"use client";
import EnvironmentVariables from "./EnvironmentVariables";
import HttpClient from "./HttpClient";
import PathParameters from "./PathParameters";
import QueryParameters from "./QueryParameters";
import WorkingWithArraysAsynchronously from "./WorkingWithArraysAsynchronously";
import WorkingWithObjects from "./WorkingWithObjects";
import WorkingWithObjectsAsynchronously from "./WorkingWithObjectsAsynchronously";
const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;

function Lab5() {
  return (
    <div>
      <WorkingWithArraysAsynchronously />
      <WorkingWithObjectsAsynchronously />
      <HttpClient />
      <WorkingWithObjects />
      <QueryParameters />
      <hr />
      <h1>Lab 5</h1>
      <a href={`${HTTP_SERVER}/Lab5/welcome`}>Welcome</a>
      <hr />
      <PathParameters />
      <hr />
      <EnvironmentVariables />
    </div>
  );
}
export default Lab5;
