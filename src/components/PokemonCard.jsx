import { styled } from "@linaria/react";

const Card = styled.article`
  height: 100%;
  background-color: black;
  padding-inline: 44px;

  @media (max-width: 768px) {
    padding-inline: 24px;
  }
`;

const PokemonName = styled.h2`
  color: #a0a0a0;
  font-size: 48px;
  line-height: 100%;
  font-weight: 700;
  padding-top: 44px;
  text-transform: capitalize;

  @media (max-width: 768px) {
    font-size: 32px;
    padding-top: 24px;
  }
`;

const PokemonImage = styled.img`
  padding-top: 44px;
  display: block;
  margin: 0 auto;
  width: 300px;
  height: 300px;
  object-fit: contain;
  image-rendering: pixelated;

  @media (max-width: 768px) {
    width: 200px;
    height: 200px;
    padding-top: 24px;
  }
`;

const PokemonInfo = styled.div`
  padding-top: 44px;
  padding-bottom: 16px;
  display: flex;
  flex-direction: column;
  color: #a0a0a0;
  font-size: 17px;
  line-height: 150%;
  font-weight: 500;

  @media (max-width: 768px) {
    padding-top: 24px;
    font-size: 15px;
  }
`;

export default function PokemonCard({ pokemon }) {
  return (
    <Card>
      <PokemonName>{pokemon.name}</PokemonName>
      <PokemonImage
        src={pokemon.sprite}
        alt={`Покемон ${pokemon.name}`}
        loading="lazy"
        decoding="async"
        width="300"
        height="300"
      />
      <PokemonInfo>
        <p>Снялся в 78 сериях</p>
        <p>id: {pokemon.id}</p>
        <p>height: {pokemon.height}</p>
        <p>attack: {pokemon.attack}</p>
      </PokemonInfo>
    </Card>
  );
}