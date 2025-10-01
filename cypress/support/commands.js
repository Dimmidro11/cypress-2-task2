Cypress.Commands.add("generateUser", () => {
    const userId = Math.floor(Math.random() * 10000);

    return {
        "id": userId,
        "username": `username${userId}`,
        "firstName": `firstName${userId}`,
        "lastName": `lastName${userId}`,
        "email": `user${userId}@qamid.ru`,
        "password": `password${userId}`,
        "phone": `phone${userId}`,
        "userStatus": 0
    };
});

Cypress.Commands.add("updateUserData", (user) => {
    return {
        "id": user.id,
        "username": user.username,
        "firstName": `firstNameUpdate`,
        "lastName": `lastNameUpdate`,
        "email": `userUpdate@qamid.ru`,
        "password": `passwordUpdate`,
        "phone": `phoneUpdate`,
        "userStatus": 0
    };
});

Cypress.Commands.add("createUser", (user) => {
    return cy
                .request({
                    url: "https://petstore.swagger.io/v2/user",
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        "Accept": "application/json"
                    },
                    body: user
                    })
                        .then((response) => {
                            expect(response.status).eq(200);
                            expect(response.body.message).eq(user.id.toString());
                            expect(response.body.type).eq("unknown");
                        });
});

Cypress.Commands.add("getUser", (user, status = 200) => {
    return cy
        .request({
            url: `https://petstore.swagger.io/v2/user/${user.username}`,
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json"
            },
            failOnStatusCode: false
        })
        .then((response) => {
            expect(response.status).eq(status);
            if (response.status === 200) {
                expect(response.body.email).eq(user.email);
                expect(response.body.firstName).eq(user.firstName);
                expect(response.body.id).eq(user.id);
                expect(response.body.password).eq(user.password);
                expect(response.body.phone).eq(user.phone);
                expect(response.body.username).eq(user.username);
            }
        });
});

Cypress.Commands.add("updateUser", (user) => {
    return cy.request({
        method: "PUT",
        url: `https://petstore.swagger.io/v2/user/${user.username}`,
        headers: {
            "Content-Type": "application/json",
            "Accept": "application/json",
        },
        body: user,
        failOnStatusCode: false
    });
});

Cypress.Commands.add("deleteUser", (user, status = 200) => {
    return cy.request({
            url: `https://petstore.swagger.io/v2/user/${user.username}`,
            method: "DELETE",
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json"
            },
            failOnStatusCode: false
    })
    .then((response) => {
        expect(response.status).eq(status);
        if (response.status === 200) {
          expect(response.body.message).eq(user.username);
            expect(response.body.type).eq("unknown");  
        };
    });
});

