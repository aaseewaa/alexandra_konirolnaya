import React from "react";
import { PETS } from "../data/pets";
import PetCard from "../components/PetCrd";
import "./PatList.css";

const PetsList = () => {
	const [pets, setPets] = React.useState([]);
	const [loading, setLoading] = React.useState(true);
	const [error, setError] = React.useState("");
	const [filterType, setFilterType] = React.useState("Все");

	React.useEffect(() => {
		try {
			setLoading(true);
			setPets(PETS);
		} catch (e) {
			setError("error");
		} finally {
			setLoading(false);
		}
	}, []);

	const handleFeed = (id) => {
		setPets(prev =>
			prev.map(p => {
				if (p.id === id) {
					const next = Math.min(500, p.hunger + 10);
					return { ...p, hunger: next };
				}
				return p;
			})
		);
	};

	const typeOptions = ["Все", ...Array.from(new Set(pets.map(p => p.type)))];

	const filtered = pets.filter(p => (filterType === "Все" ? true : p.type === filterType));

	if (loading) {
		return <div className="loading">Загрузка питомцев...</div>;
	}

	if (error) {
		return <div className="error">{error}</div>;
	}

	if (filtered.length === 0) {
		return (
			<div className="page">
				<h1>Питомцы</h1>
				<div className="toolbar">
					<label className="toolbar__label">Тип:</label>
					<select
						className="select"
						value={filterType}
						onChange={(e) => setFilterType(e.target.value)}
					>
						{typeOptions.map(t => (
							<option key={t} value={t}>{t}</option>
						))}
					</select>
				</div>
				<div className="no-pets">ой таких нет</div>
			</div>
		);
	}

	return (
		<div className="page">
			<h1>Питомцы</h1>

			<div className="toolbar">
				<label className="toolbar__label">Тип:</label>
				<select
					className="select"
					value={filterType}
					onChange={(e) => setFilterType(e.target.value)}
				>
					{typeOptions.map(t => (
						<option key={t} value={t}>{t}</option>
					))}
				</select>
			</div>

			<div className="grid pets-list">
				{filtered.map(pet => (
					<PetCard key={pet.id} pet={pet} onFeed={handleFeed} />
				))}
			</div>
		</div>
	);
};

export default PetsList;
