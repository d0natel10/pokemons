import { styled } from "@linaria/react";
import { useState } from "react";
import PokemonCard from "./PokemonCard.jsx";

const Wrapper = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  margin-top: 54px;
  padding-inline: 150px;
  gap: 12px;

  @media (max-width: 1280px) {
    padding-inline: 40px;
  }

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    padding-inline: 20px;
    margin-top: 24px;
  }
`;

const List = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-content: flex-start;
  gap: 10px 6px;

  @media (max-width: 768px) {
    margin-bottom: 24px;
  }
`;

const PokemonButtons = styled.button`
  color: white;
  background-color: #1986ec;
  border: none;
  border-radius: 44px;
  padding: 20px 20px;
  font-size: 20px;
  line-height: 100%;
  font-weight: 500;
  text-align: center;
  cursor: pointer;
  font-family: "Raleway", sans-serif;
  transition:
    background-color 0.15s ease,
    transform 0.15s ease;

  &:hover {
    background-color: #1565c0;
  }

  &:active {
    transform: scale(0.95);
  }

  &[data-active="true"] {
    background-color: #0d47a1;
    box-shadow: 0 0 0 2px white;
  }

  @media (max-width: 768px) {
    font-size: 16px;
    padding: 14px 16px;
  }
`;

export default function PokemonList({ pokemons }) {
  const [selected, setSelected] = useState(pokemons[0]);

  return (
    <Wrapper>
      <List>
        {pokemons.map((pokemon) => (
          <PokemonButtons
            key={pokemon.name}
            onClick={() => setSelected(pokemon)}
            data-active={selected?.name === pokemon.name}
          >
            {pokemon.name}
          </PokemonButtons>
        ))}
      </List>

      <PokemonCard pokemon={selected} />
    </Wrapper>
  );
}
