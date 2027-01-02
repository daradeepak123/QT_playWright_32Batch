Feature: OrangeHRM module controls

  Scenario Outline: Show the primary control for a module
    Given I am logged in as the demo administrator
    When I open the "<module>" module
    Then the "<elementType>" "<control>" is visible on the module page

    Examples:
      | module       | elementType | control             |
      | Admin        | button      | Add                 |
      | PIM          | button      | Add                 |
      | Leave        | link        | Apply               |
      | Time         | textbox     | Type for hints...   |
      | Recruitment  | button      | Add                 |
      | My Info      | tab         | Contact Details     |
      | Performance  | link        | My Trackers         |
      | Dashboard    | button      | Assign Leave        |
      | Directory    | text        | Ranga Akunuri       |
      | Maintenance  | button      | Confirm             |
      | Claim        | button      | Assign Claim        |
      | Buzz         | textbox     | What's on your mind?|
