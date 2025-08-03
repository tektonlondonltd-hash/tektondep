
export default function Services() {
  const services = [
    { name: "Renovation", icon: "🏡" },
    { name: "Bathrooms", icon: "🚿" },
    { name: "Kitchens", icon: "🍳" }
  ];

  return (
    <div>
      <h1>Our Services</h1>
      <ul>
        {services.map((service) => (
          <li key={service.name}>
            <span>{service.icon}</span> {service.name}
          </li>
        ))}
      </ul>
    </div>
  );
}
