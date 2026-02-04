# Game Development Guidelines

- If you are building a game, define it's category (for example flappy bird clone) and look for best practices and open source implementations of such game to use as a reference.

## When to Use Phaser

- If prompt asks to create a game which requires animations - consider using Phaser

## Phaser Configuration

### Keyboard and Touch Handling

- If Phaser is used and keyboard navigation is used, make sure Phaser content is not scrolled away on keyboard or touch interaction
- Ideally use Phaser as the only display for all content

### Best Practices

- Prevent default scroll behavior when game is focused
- Handle touch events properly for mobile gameplay
- Consider using Phaser's built-in input system for cross-platform compatibility
- For sound effects, music, in-game graphics search https://opengameart.org/

