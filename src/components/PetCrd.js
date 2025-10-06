import React from "react";
import { Link } from "react-router-dom";
import "./PetCard.css";

const PetCard = ({ pet, onFeed }) => {
	return (
		<div className="pet-card">
			{/* Фото питомца */}
			{pet.image && (
				<div className="pet-img">
					<img
						src={pet.image}
						alt={pet.name}
						className="pet-card__img"
					/>
				</div>
			)}

			{/* Название и тип */}
			<div className="pet-card__row">
				<div className="pet-card__name">{pet.name}</div>
				<div className="pet-card__type">{pet.type}</div>
			</div>

			{/* Сытость */}
			<div className="pet-card__hunger">
				Сытость: {pet.hunger}
			</div>

			{/* Кнопки */}
			<div className="pet-card__actions">
				<button
					className="btn"
					onClick={() => onFeed && onFeed(pet.id)}
				>
					Покормить
				</button>

				<Link className="btn btn--link" to={`/pet/${pet.id}`}>
					Детали
				</Link>
			</div>
		</div>
	);
};

export default PetCard;
