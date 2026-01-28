import { useContext, useEffect } from "react";
import { useParams, useSearchParams } from "react-router-dom";

import BackButton from "./BackButton";
import styles from "./City.module.css";
import Spinner from "./Spinner";
import { Cities, CitiesContext } from "../contexts/CitiesContext";

const formatDate = (date) =>
  new Intl.DateTimeFormat("en", {
    day: "numeric",
    month: "long",
    year: "numeric",
    weekday: "long",
  }).format(new Date(date));

function City() {
  const { id } = useParams();
  const { getCity, currentCity, isLoading } = Cities();
  useEffect(
    function () {
      getCity(id);
    },
    [id, getCity],
  );
  const { cityName, emoji, date, notes } = currentCity;
  if (isLoading) return <Spinner />;
  return (
    <div className={styles.city}>
      <div className={styles.row}>
        <h5>City Name</h5>
        <h3>
          <span>{emoji}</span>
          {cityName}
        </h3>
      </div>
      <div className={styles.row}>
        <h6>You went to {cityName} on</h6>
        <p>{formatDate(date || null)}</p>
      </div>
      {notes && (
        <div className={styles.row}>
          <h6>Your Notes</h6>
          <p>{notes}</p>
        </div>
      )}
      <div className={styles.row}>
        <h6>Learn More </h6>
        <a
          href={`https://en.wikipedia.org/wiki/${cityName}`}
          target="_blank"
          role="noreffrrer">
          checkout {cityName} on wikipedia &rarr;
        </a>
      </div>
      <BackButton />
    </div>
  );
}

export default City;
