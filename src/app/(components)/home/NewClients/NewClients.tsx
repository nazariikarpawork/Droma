"use client";
import React from "react";
import styles from "./NewClients.module.scss";
import Image from "next/image";
import { Title } from "../../../(components)/index";
import Logo from "../../../../../public/images/logo/TFLogo.png";
import NoNewClients from "./NoNewClients/NoNewClients";

const NewClients: React.FC = ({ newClientsThisWeek }) => {
  // console.log(newClientsThisWeek, 'newClientsThisWeek')
  // const clients = [
  //   {
  //     name: "Mary John",
  //     age: 21,
  //     goal: "Lose weight",
  //     program: "Couch to 5K",
  //   },
  //   {
  //     name: "Aleena Golden",
  //     age: 33,
  //     goal: "Run ½ Marathon",
  //     program: "Your First ½ Marathon",
  //   },
  //   {
  //     name: "Aleena Golden",
  //     age: 33,
  //     goal: "Run ½ Marathon",
  //     program: "Your First ½ Marathon",
  //   },
  //   {
  //     name: "Aleena Golden",
  //     age: 33,
  //     goal: "Run ½ Marathon",
  //     program: "Your First ½ Marathon",
  //   },
  //   {
  //     name: "Aleena Golden",
  //     age: 33,
  //     goal: "Run ½ Marathon",
  //     program: "Your First ½ Marathon",
  //   },
  //   {
  //     name: "Aleena Golden",
  //     age: 33,
  //     goal: "Run ½ Marathon",
  //     program: "Your First ½ Marathon",
  //   },
  // ];

  const Shortened = (title, maxLength = 15) => {
    if (title?.length > maxLength) {
      return title.substring(0, maxLength) + "...";
    }
    return title;
  };

  return (
    <div className={styles.newClientBox}>
      <Title text="New clients this week" />
      <div className={styles.tableBox}>
        {newClientsThisWeek.users && newClientsThisWeek.users.length > 0 ? (
          <>
            <table className={styles.clientsTable}>
              <thead className={styles.tableHeader}>
                <tr>
                  <th>
                    <div
                      style={{ marginLeft: "48px" }}
                      className={styles.greyHeadertext}
                    >
                      Client name
                    </div>
                  </th>
                  <th className={styles.goalTitle}>
                    <div className={styles.greyHeaderGoalText}>Goal</div>
                  </th>
                  <th className={styles.programTitle}>
                    <div className={styles.greyHeadertext}>Program</div>
                  </th>
                </tr>
              </thead>
              <tbody className={styles.tableBody}>
                {newClientsThisWeek.users.map((client, index) => {
                  const avatarUrl =
                    client.avatarUrl !== "" ? client.avatarUrl : Logo;

                  return (
                    <tr key={index} className={styles.client}>
                      <td className={styles.client__initials}>
                        <div className={styles.client__avatar}>
                          <Image
                            width={40}
                            height={40}
                            src={avatarUrl}
                            alt="Photo"
                            className={styles.avatar} 
                          />
                        </div>

                        <div className={styles.clientGeneral}>
                          <h5>{client.profile.fullname}</h5>
                          <p className={styles.greytext}>{client.age}</p>
                        </div>
                      </td>
                      <td className={styles.clientGoal}>
                        {Shortened(client?.goal)}
                      </td>
                      <td className={styles.clientProgram}>
                        <div>{client.program}</div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </>
        ) : (
          <>
            <NoNewClients text="You have no new client's" />
          </>
        )}
      </div>
    </div>
  );
};

export default NewClients;
