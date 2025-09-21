import React from "react";
import { useTranslation } from "react-i18next";
import img from "../assets/img.png";
import img1 from "../assets/IMAGE.png";

const Header = () => {
  const { t } = useTranslation();

  const items = [
    {
      id: 1,
      title: "MacBook Pro",
      location: "Central Library",
      status: "status_lost",
      date: "2024-01-20",
      badge: "status_active",
    },
    {
      id: 2,
      title: "AirPods Pro",
      location: "University Campus",
      status: "status_lost",
      date: "2024-01-18",
      badge: "status_found",
    },
    {
      id: 3,
      title: "Nike Backpack",
      location: "City Gym",
      status: "status_found",
      date: "2024-01-15",
      badge: "status_active",
    },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <div className="flex flex-col lg:flex-row gap-6 px-4 lg:px-10">
        {/* профиль */}
        <div className="flex flex-col items-center gap-4 p-6 border border-gray-300 dark:border-gray-700 rounded-lg shadow-md mt-10 w-full max-w-sm mx-auto bg-white dark:bg-gray-800">
          <img src={img} alt="avatar" className="w-32 rounded-full" />
          <h1 className="text-xl font-semibold">John Doe</h1>
          <h2 className="text-gray-600 dark:text-gray-400 text-center">john.doe@example.com</h2>

          <div className="flex justify-center gap-8 text-center flex-wrap mt-2">
            <div>
              <h1 className="text-blue-600 text-2xl">5</h1>
              <p>{t("reported")}</p>
            </div>
            <div>
              <h1 className="text-blue-600 text-2xl">2</h1>
              <p>{t("found")}</p>
            </div>
            <div>
              <h1 className="text-blue-600 text-2xl">3</h1>
              <p>Matches</p>
            </div>
          </div>

          <div className="flex flex-col gap-3 w-full mt-4">
            <button className="w-full py-2 rounded bg-gray-100 dark:bg-gray-700 hover:bg-blue-500 hover:text-white transition">{t("reported")}</button>
            <button className="w-full py-2 rounded bg-gray-100 dark:bg-gray-700 hover:bg-blue-500 hover:text-white transition">{t("notifications")}</button>
            <button className="w-full py-2 rounded bg-gray-100 dark:bg-gray-700 hover:bg-blue-500 hover:text-white transition">{t("settings")}</button>
          </div>
        </div>

        {/* карточки */}
        <div className="flex-1 mt-10 flex flex-col gap-5">
          <h1 className="text-xl font-semibold">{t("reportedItems")}</h1>

          {items.map((it) => (
            <div key={it.id} className="flex flex-col sm:flex-row gap-4 border border-gray-300 dark:border-gray-700 p-4 rounded-lg shadow bg-white dark:bg-gray-800">
              <img src={img1} alt={it.title} className="w-40 h-40 object-cover mx-auto sm:mx-0 rounded-md" />
              <div className="flex-1 text-center sm:text-left">
                <h2 className="font-semibold">{it.title}</h2>
                <p className="mt-1 mb-1">{it.location}</p>
                <p className={it.status === "status_lost" ? "text-red-600" : "text-green-600"}>
                  {t(it.status)}
                </p>
              </div>
              <div className="flex flex-col items-center sm:items-end justify-between">
                <p>{it.date}</p>
                <p className="bg-green-200 text-green-500 text-center rounded-2xl px-3 py-1 mt-2">{t(it.badge)}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* футер */}
      <div className="flex flex-col sm:flex-row justify-between items-center mt-10 border-t-2 border-gray-300 dark:border-gray-700 p-6 bg-white dark:bg-gray-900">
        <h2 className="text-sm">{t("copyright")}</h2>
        <ul className="flex flex-wrap justify-center gap-6 mt-4 sm:mt-0 text-gray-600 dark:text-gray-400 text-sm">
          <li>{t("privacy")}</li>
          <li>{t("terms")}</li>
          <li>{t("contact")}</li>
        </ul>
      </div>
    </div>
  );
};

export default Header;
