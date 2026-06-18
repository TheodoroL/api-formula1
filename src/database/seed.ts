import { driversInsert, teamsInsert } from "../services/serivce.js";

const teams = [
  { name: "Mercedes", base: "Brackley, United Kingdom" },
  { name: "Red Bull Racing", base: "Milton Keynes, United Kingdom" },
  { name: "Ferrari", base: "Maranello, Italy" },
  { name: "McLaren", base: "Woking, United Kingdom" },
  { name: "Alpine", base: "Enstone, United Kingdom" },
  { name: "Aston Martin", base: "Silverstone, United Kingdom" },
  { name: "AlphaTauri", base: "Faenza, Italy" },
  { name: "Alfa Romeo", base: "Hinwil, Switzerland" },
  { name: "Haas", base: "Kannapolis, United States" },
  { name: "Williams", base: "Grove, United Kingdom" },
];

const drivers = [
  { name: "Lewis Hamilton", team: "Mercedes" },
  { name: "Valtteri Bottas", team: "Mercedes" },
  { name: "Max Verstappen", team: "Red Bull Racing" },
  { name: "Sergio Pérez", team: "Red Bull Racing" },
  { name: "Charles Leclerc", team: "Ferrari" },
  { name: "Carlos Sainz", team: "Ferrari" },
  { name: "Lando Norris", team: "McLaren" },
  { name: "Daniel Ricciardo", team: "McLaren" },
  { name: "Fernando Alonso", team: "Alpine" },
  { name: "Esteban Ocon", team: "Alpine" },
  { name: "Sebastian Vettel", team: "Aston Martin" },
  { name: "Lance Stroll", team: "Aston Martin" },
  { name: "Pierre Gasly", team: "AlphaTauri" },
  { name: "Yuki Tsunoda", team: "AlphaTauri" },
  { name: "Valtteri Bottas", team: "Alfa Romeo" },
];

const teamIdsMap = new Map<string, number | bigint>();

for (const team of teams) {
  const result = teamsInsert.run(team.name, team.base);
  teamIdsMap.set(team.name, result.lastInsertRowid);
}

for (const driver of drivers) {
  const teamId = teamIdsMap.get(driver.team);

  if (teamId !== undefined) {
    driversInsert.run(driver.name, teamId);
  }
}
