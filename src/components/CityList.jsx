import React, { useContext } from "react";
import styles from "./CityList.module.css";
import CityItem from "./CityItem";
import Spinner from "./Spinner";
import { Cities, CitiesContext } from "../contexts/CitiesContext";
export default function CityList() {
  const { isLoading, cities } = Cities();
  if (isLoading) return <Spinner />;
  return (
    <ul className={styles.cityList}>
      {cities.map((city) => (
        <CityItem
          key={city.id}
          city={city}
        />
      ))}
    </ul>
  );
}
