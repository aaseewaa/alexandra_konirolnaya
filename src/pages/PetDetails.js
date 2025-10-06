import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { PETS } from "../data/pets";
import "./PetDetails.css";

const PetDetails = () => {
	const { id } = useParams();
	const navigate = useNavigate();

	const [pet, setPet] = React.useState(null);

	React.useEffect(() => {
		const pid = Number(id);
		const found = PETS.find(p => p.id === pid) || null;
		setPet(found);
	}, [id]);

	const handleFeed = () => {
		setPet(prev => {
			if (!prev) return prev;
			const next = Math.min(100, prev.hunger + 10);
			return { ...prev, hunger: next };
		});
	};

	if (!pet) {
		return <div className="page">Питомец не найден</div>;
	}

	return (
		<div className="page">
			<h1>{pet.name}</h1>

			<div className="details">
				<div><strong>Тип:</strong> {pet.type}</div>
				<div><strong>Сытость:</strong> {pet.hunger}</div>
				<div><strong>Возраст:</strong> {pet.age}</div>
				<div><strong>Еда:</strong> {pet.food}</div>
			</div>

			<div className="actions">
				<button className="btn" onClick={handleFeed}>Покормить</button>
				<button className="btn btn--secondary" onClick={() => navigate(-1)}>Назад</button>
			</div>
		</div>
	);
};

export default PetDetails;
