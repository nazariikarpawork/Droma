"use client";
import React from "react";
import styles from "./NewClients.module.scss";
import Image from "next/image";
import { Title } from "../../../(components)/index";
import Logo from "../../../../../public/images/logo/TFLogo.png";
import NoNewClients from "./NoNewClients/NoNewClients";
import { NewClientsThisWeekResponse } from "@/redux/client/client.slice";

interface NewClientsProps {
  /** [] until the request lands. */
  newClientsThisWeek: NewClientsThisWeekResponse | [];
}

const NewClients: React.FC<NewClientsProps> = ({ newClientsThisWeek }) => {
  const users = Array.isArray(newClientsThisWeek) ? [] : newClientsThisWeek.users;

  const Shortened = (title: string, maxLength = 15) => {
    if (title?.length > maxLength) {
      return title.substring(0, maxLength) + "...";
    }
    return title;
  };

  return (
    <div className={styles.newClientBox}>
      <Title text="New clients this week" />
      <div className={styles.tableBox}>
        {users && users.length > 0 ? (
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
                {users.map((client, index) => {
                  // The API omits avatarUrl for runners without a photo; an
                  // undefined src made next/image throw and took the page down.
                  const avatarUrl = client.avatarUrl || Logo;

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
                        {/* Goal and title live on the populated program; the
                            response has no top-level goal/program, so these
                            columns used to be blank. */}
                        {Shortened(client.programId?.goal ?? "")}
                      </td>
                      <td className={styles.clientProgram}>
                        <div>{client.programId?.title}</div>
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
