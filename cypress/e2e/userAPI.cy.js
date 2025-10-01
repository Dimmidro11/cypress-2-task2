describe("API tests", () => {

  context("Creation user", () => {
    it("Should create user", () => {
      cy
        .generateUser().then((user) => {
          cy
            .createUser(user);
        });
    });
  });

  context("When need created user", () => {
    let userData;

    beforeEach(() => {
      cy
        .generateUser().then((user) => {
          userData = user;
          cy
            .createUser(userData);

          cy
            .wait(7000);
      });
    });

    it("should get exist user", () => {
      cy
        .getUser(userData);
    });

    it("should update exist user", () => {
        cy
          .updateUserData(userData)
          .then((newUser) => {
            cy
              .updateUser(newUser);

            cy.wait(7000);

            cy
              .getUser(newUser);
          });
    });

    it("should delete exist user", () => {
      cy
        .deleteUser(userData);
    });

  });


  context("When user list may be empty", () => {
    let userData;

    beforeEach(() => {
      cy
        .generateUser().then((user) => {
          userData = user;
        });
    });

    it("should not get non-exist user", () => {
      cy
        .getUser(userData, 404);
    });

    it("should create user when update non-exist user", () => {
      cy
        .updateUser(userData);

      cy
        .wait(7000);

      cy
        .getUser(userData);
    });

    it("should not delete non-exist user", () => {
      cy
        .deleteUser(userData, 404);
    });
  });
});

  



  