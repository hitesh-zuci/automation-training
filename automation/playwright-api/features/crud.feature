Feature: CRUD operations

  Background:
    Given the API base URL is configured

  Scenario: Retrieve a user
    When I send a GET request for user 1
    Then the response status should be 200

Scenario: create a user
  When I send a POST request to create a user with:
    | name     | John Doe          |
    | username | johndoe           |
    | email    | john@example.com  |
  Then the response status should be 201
  Then the response body should contain

Scenario: Update an entire user
  When I send a PUT request to update user 1
  Then the response status should be 200

Scenario: Partially update a user
  When I send a PATCH request to update user 1
  Then the response status should be 200

Scenario: Delete a user
  When I send a DELETE request for user 1
  Then the response status should be 200

Scenario: Retrieve a non-existent user
  When I send a GET request for user 9999
  Then the response status should be 404

Scenario Outline: Retrieve users using different IDs
  When I send a GET request for user <userId>
  Then the response status should be <status>

Examples:
  | userId | status |
  | 1      | 200    |
  | 2      | 200    |
  | 3      | 200    |