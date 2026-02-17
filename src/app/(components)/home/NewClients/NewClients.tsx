"use client"
import React from "react";
import styles from "./NewClients.module.scss";
import Photo from "../../../../../public/images/Photo.png";
import Image from "next/image";
import { Title } from "../../../(components)/index";

const NewClients:React.FC = ({newClientsThisWeek}) => {

  // console.log(newClientsThisWeek, 'newClientsThisWeek')

  const clients = [
    { 
      name: "Mary John", 
      age: 21, goal: "Lose weight", 
      program: "Couch to 5K" 
    },
    {
      name: "Aleena Golden",
      age: 33,
      goal: "Run ½ Marathon",
      program: "Your First ½ Marathon",
    },
    {
      name: "Aleena Golden",
      age: 33,
      goal: "Run ½ Marathon",
      program: "Your First ½ Marathon",
    },
    {
      name: "Aleena Golden",
      age: 33,
      goal: "Run ½ Marathon",
      program: "Your First ½ Marathon",
    },
    {
      name: "Aleena Golden",
      age: 33,
      goal: "Run ½ Marathon",
      program: "Your First ½ Marathon",
    },
    {
      name: "Aleena Golden",
      age: 33,
      goal: "Run ½ Marathon",
      program: "Your First ½ Marathon",
    },
  ];

  return (
    <div className={styles.newClientBox}>
      
      <Title text="New clients this week" />
      <div className={styles.tableBox}>

  
      <table className={styles.clientsTable}>
        <thead className={styles.tableHeader}>
          <tr>
            <th>
              <div style={{ marginLeft: "48px" }} className={styles.greyHeadertext}>
                Client name
              </div>
            </th>
            <th>
              <div className={styles.greyHeadertext}>Goal</div>
            </th>
            <th>
              <div className={styles.greyHeadertext}>Program</div>
            </th>
          </tr>
        </thead>
        <tbody>
          {clients.map((client, index) => (
            <tr key={index} className={styles.client}>
              <td className={styles.client__initials}>
                <div className={styles.client__avatar}>
                  <Image width={40} height={40} src={Photo} alt="Photo" />
                </div>
                <div>
                  <h5>{client.name}</h5>
                  <p className={styles.greytext}>{client.age} y.o.</p>
                </div>
              </td>
              <td className={styles.clientGoal}>{client.goal}</td>
              <td className={styles.clientProgram}>{client.program}</td>
            </tr>
          ))}
        </tbody>
      </table>
      </div>
    </div>
  );
};

export default NewClients;
