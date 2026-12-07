import { useParams, Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getUserById } from "../api/users";

function UserDetailsPage() {
  const { id } = useParams();

  const {
    data: user,
    isLoading,
    isError,
    error
  } = useQuery({
    queryKey: ["user", id],
    queryFn: () => getUserById(id)
  });

  if (isLoading) {
    return <h2 className="status">Загрузка...</h2>;
  }

  if (isError) {
    return (
      <div className="container">
        <h2 className="error">
          Ошибка: {error.message}
        </h2>
        <Link to="/" className="back-button">
          ← Назад
        </Link>
      </div>
    );
  }

  return (
    <div className="container details-container">
      <Link to="/" className="back-button">
        ← Назад к списку
      </Link>

      <div className="details-card">
        <div className="details-header">

          <div>
            <p className="subtitle">USER PROFILE</p>
            <h1>{user.name}</h1>
            <p>@{user.username}</p>
          </div>
        </div>

        <div className="details-content">
          <h2>Личная информация</h2>

          <div className="detail-item">
            <span>Email</span>
            <p>{user.email}</p>
          </div>

          <div className="detail-item">
            <span>Телефон</span>
            <p>{user.phone}</p>
          </div>

          <div className="detail-item">
            <span>Сайт</span>
            <p>{user.website}</p>
          </div>

          <h2>Адрес</h2>

          <div className="detail-item">
            <span>Город</span>
            <p>{user.address.city}</p>
          </div>

          <div className="detail-item">
            <span>Улица</span>
            <p>{user.address.street}</p>
          </div>

          <h2>Компания</h2>

          <div className="detail-item">
            <span>Название компании</span>
            <p>{user.company.name}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default UserDetailsPage;