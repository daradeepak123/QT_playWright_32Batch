Feature: OrangeHRM module content

  Scenario Outline: Show the main content for a module
    Given I am logged in as the demo administrator
    When I open the "<module>" module
    Then the "<elementType>" "<expected>" is visible on the module page

    Examples:
      | module       | elementType | expected                         |
      | Admin        | heading     | System Users                     |
      | PIM          | heading     | Employee Information             |
      | Leave        | heading     | Leave List                       |
      | Time         | heading     | Select Employee                  |
      | Recruitment  | heading     | Candidates                       |
      | My Info      | heading     | Personal Details                 |
      | Performance  | heading     | Employee Reviews                 |
      | Dashboard    | text        | Time at Work                     |
      | Directory    | textPattern | Records Found                    |
      | Maintenance  | textPattern | validate your credentials below  |
      | Claim        | heading     | Employee Claims                  |
      | Buzz         | link        | Buzz Newsfeed                    |
