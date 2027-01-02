Feature: OrangeHRM module headings

  Scenario Outline: Show the correct module heading
    Given I am logged in as the demo administrator
    When I open the "<module>" module
    Then the "<heading>" module heading is visible

    Examples:
      | module       | heading              |
      | Admin        | Admin                |
      | PIM          | PIM                  |
      | Leave        | Leave                |
      | Time         | Time                 |
      | Recruitment  | Recruitment          |
      | My Info      | PIM                  |
      | Performance  | Performance          |
      | Dashboard    | Dashboard            |
      | Directory    | Directory            |
      | Maintenance  | Administrator Access |
      | Claim        | Claim                |
      | Buzz         | Buzz                 |
