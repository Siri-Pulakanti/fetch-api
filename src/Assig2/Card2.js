import React from "react";

function Card2({ person }) {
  return (
    <div class="card mb-3 text-start" style={{ maxWidth: "540px" }}>
      <div class="row g-0">
        <div class="col-md-4">
          <img src={person.img} className="img-fluid rounded-start" />
        </div>
        <div class="col-md-8">
          <div class="card-body">
            <h5 class="card-title">Name:{person.name}</h5>
            <h5 class="card-title">Email:{person.email}</h5>
            <h5>Address:</h5>
            <ul className="list-group">
              <p class="card-text">
                <h6 className="list-group-item">
                  Street:{person.address.street}
                </h6>

                <h6 className="list-group-item">City:{person.address.city}</h6>
                <h6 className="list-group-item">
                  ZipCode:{person.address.zipcode}
                </h6>
              </p>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Card2;
