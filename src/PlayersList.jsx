// src/PlayersList.js
import React from "react";
import players from "./Players";
import Player from "./Player";
import { Container, Row, Col } from "react-bootstrap";

function PlayersList() {
  return (
    <Container>
      <Row className="justify-content-center">
        {players.map((player, index) => (
          <Col key={index} sm={6} md={4} lg={3}>
            <Player {...player} />
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default PlayersList;
