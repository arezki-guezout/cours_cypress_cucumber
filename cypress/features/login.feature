Feature: fonctionnalite d authentification

    Scenario: login with valid credentials
        Given je suis sur le site "https://www.saucedemo.com/"
        When je saisi le username "standard_user"
        And je saisi le password "secret_sauce"
        And je clique sur le boutton login
        Then je suis redirige ver le dashbord
    
    Scenario: login with invalid credentials
        Given je suis sur le site "https://www.saucedemo.com/"
        When je saisi le username "wrong_user"
        And je saisi le password "wrong_pass"
        And je clique sur le boutton login
        Then un message d erreur est affiche