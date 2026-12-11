package app.model;

import org.springframework.data.jpa.repository.JpaRepository;

/** Reads and writes Organiser rows; Spring Data implements it. */
public interface OrganiserRepository extends JpaRepository<Organiser, String> {

  boolean existsByEmailIgnoreCase(String email);

  java.util.Optional<Organiser> findByEmailIgnoreCase(String email);
}
