import React, { useState, useEffect } from "react"
import logo from './logo.svg';
// import walogo from './whatsapp-logo.png';
// import walogo from 'http://localhost:8300/fileUload/1757487737791--23.jpg';
import './App.css';
import './bootstrap.css';
import { connect, useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom'
import { usersAction, usersPrismaAction } from './UserAction'

import axios from 'axios';

function App(props) {

  const dispatch = useDispatch();

  const [imagePaths, setImagePaths] = useState([]);

  const imageUrl = "http://localhost:8300/fileUload/1757487737949--21.jpg";

  useEffect(() => {
    // Example static data; replace with your API fetch if needed
    setImagePaths([
      "fileUload/1757487737791--23.jpg",
      "fileUload/1757487737865--22.jpg"
    ]);
  }, []);

  const serverUrl = "http://localhost:8300";

  const [user, setUser] = useState({
    first_name: "Pratap",
    middle_name: "Chandra",
    last_name: "Santra",
    contact_no: 1231231234,
    email_id: "ppccss@g.com",
    salary: 1234,
    image_path: "",
    bank_account_no: "",
    password: '123456'
  })
  const [image, setImage] = useState([])
  const [userId, setUserid] = useState("")
  const [password, setPassword] = useState("")


  const setdata = (e) => {
    const { name, value } = e.target
    setUser((preValue) => {
      return {
        ...preValue,
        [name]: value
      };
    })
  }

  const updateFile = (e) => {
    console.log("e.target------", e.target.files)
    // setImage(e.target.files[0])
    setImage(Array.from(e.target.files));
    /* setUser((prevValue) => {
      return {
        ...prevValue,
        image_path: e.target.files[0]
      };
    }); */
  }

  /* on submit login data */
  function onLogin(e) {
    e.preventDefault();
    console.log("image-=---", image)
    dispatch(usersAction(image, user, props.history))
  }

  function prismaSubmit(e) {
    e.preventDefault();
    dispatch(usersPrismaAction(image, user, props.history))
  }

  /* on submit login form */
  function submitLogin(e) {
    e.preventDefault();
    console.log("submitLogin-=---", image)
    // dispatch(usersAction(image, user, props.history))
  }

  return (
    <>
      {/* <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <img src={walogo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header>
    </div> */}
      <div className="top-container">

        <div>
          {imagePaths.map((path, index) => (
            <img
              key={index}
              src={`${serverUrl}/${path}`}
              alt={`Image ${index + 1}`}
              style={{ width: '100px', margin: '10px' }}
            />
          ))}
          <img src={imageUrl} alt="Uploaded file" style={{ width: '100px', margin: '10px' }} />
        </div>

        {/* <img src={walogo} className="App-logo" alt="logo" /> */}
        <form onSubmit={onLogin}>
          <div className="input-container">
            <label>Enter your First Name: </label>
            <input
              type="text"
              className="form-control input_value"
              placeholder="Enter your First Name"
              onChange={setdata}
              value={user.first_name}
              name="first_name"
            />
          </div>
          <div className="input-container">
            <label>Enter your Middle Name: </label>
            <input
              type="text"
              className="form-control input_value"
              placeholder="Enter your Middle Name"
              onChange={setdata}
              value={user.middle_name}
              name="middle_name"
            />
          </div>
          <div className="input-container">
            <label>Enter your Last Name: </label>
            <input
              type="text"
              className="form-control input_value"
              placeholder="Enter your Last Name"
              onChange={setdata}
              value={user.last_name}
              name="last_name"
            />
          </div>
          <div className="input-container">
            <label>Enter your Contact No.: </label>
            <input
              type="text"
              className="form-control input_value"
              placeholder="Enter your Contact No."
              onChange={setdata}
              value={user.contact_no}
              name="contact_no"
            />
          </div>

          <div className="input-container">
            <label>Enter your E-mail Id: </label>
            <input
              type="text"
              className="form-control input_value"
              placeholder="Enter your E-mail Id"
              onChange={setdata}
              value={user.email_id}
              name="email_id"
            />
          </div>

          <div className="input-container">
            <label>Enter your Password: </label>
            <input
              type="text"
              className="form-control input_value"
              placeholder="Enter your password"
              onChange={setdata}
              value={user.password}
              name="password"
            />
          </div>

          <div className="input-container">
            <label>Salay: </label>
            <input
              type="text"
              className="form-control input_value"
              placeholder="Salay"
              onChange={setdata}
              value={user.salary}
              name="salary"
            />
          </div>

          <div className="input-container">
            <label>Upload you image: </label>
            <input
              type="file"
              className="form-control input_value"
              placeholder="Upload you image"
              onChange={updateFile}
              // value={user.image_path}
              name="image_path"
              multiple
            />
          </div>

          <div className="input-container">
            <label>Bank A/c No.</label>
            <input
              type="text"
              className="form-control input_value"
              placeholder="Your Bank Account No."
              onChange={setdata}
              value={user.bank_account_no}
              name="bank_account_no"
            />
          </div>
          <div className="button_container">
            <button
              type="submit" name="login_btn" className="btn btn-primary-c btn-block" autoFocus={true} onClick={onLogin}
            >
              Submit
            </button>
            <button
              type="submit" name="login_btn" className="btn btn-primary-c btn-block" autoFocus={true} onClick={prismaSubmit}
            >
              Prisma Submit
            </button>
          </div>
        </form>

        <form onSubmit={submitLogin}>
          <div className="input-container">
            <label>Userid: </label>
            <input
              type="text"
              className="form-control input_value"
              placeholder="Enter your email"
              onChange={(text) => setUserid(text)}
              value={userId}
              name="email-id"
            />
          </div>
          <div className="input-container">
            <label>Password: </label>
            <input
              type="text"
              className="form-control input_value"
              placeholder="Enter your email"
              onChange={(text) => setPassword(text)}
              value={password}
              name="password"
            />
          </div>
          <button
            type="submit" name="login_btn" className="btn btn-primary-c btn-block" autoFocus={true} onClick={submitLogin}
          >Login
          </button>
        </form>
      </div>
    </>
  );
}

export default App;

/* 
"first_name":"qqq",     
  "middle_name":"www",    
  "last_name":"eee",      
  "contact_no":1111111111,
  "email_id":"fdsa@g.com",
  "status":1,
  "is_deleted":1,
  "salary":1111,
  "image_path":null,
  "created_at":"2025-09-06T02:07:23.653Z",
  "updated_at": "2025-09-06T02:07:23.653Z"

*/






