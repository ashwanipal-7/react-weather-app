import { useState } from 'react'
import './App.css'
import * as React from 'react';
import Stack from '@mui/material/Stack';
import SearchInfo from './SearchInfo';
import Weather from './Weather.jsx';

function App() {

  return (
    <>
      <h2 style={{color: "#000" , margin: "5px"}}>Weather App </h2>
      <Weather/>
    </>
  )
}

export default App;
