using UnityEngine;
using UnityEngine.UI;

public class GameManager : MonoBehaviour
{
    [Header("UI")]
    public Text scoreText;
    public Text healthText;
    public Slider healthBar;
    public GameObject gameOverPanel;
    
    [Header("Game Settings")]
    public float score = 0f;
    public float scoreMultiplier = 1f;
    
    private RobotController player;
    private bool gameOver = false;
    
    void Start()
    {
        GameObject playerObj = GameObject.FindGameObjectWithTag("Player");
        if (playerObj != null)
        {
            player = playerObj.GetComponent<RobotController>();
        }
        
        if (gameOverPanel != null)
            gameOverPanel.SetActive(false);
    }
    
    void Update()
    {
        UpdateUI();
        UpdateScore();
    }
    
    void UpdateUI()
    {
        if (player != null)
        {
            float health = player.GetHealth();
            float maxHealth = player.GetMaxHealth();
            
            if (healthText != null)
                healthText.text = "Health: " + Mathf.Ceil(health).ToString();
            
            if (healthBar != null)
                healthBar.value = health / maxHealth;
        }
        
        if (scoreText != null)
            scoreText.text = "Score: " + Mathf.Floor(score).ToString();
    }
    
    void UpdateScore()
    {
        if (!gameOver)
        {
            score += Time.deltaTime * scoreMultiplier;
        }
    }
    
    public void AddScore(float points)
    {
        score += points;
    }
    
    public void GameOver()
    {
        gameOver = true;
        if (gameOverPanel != null)
            gameOverPanel.SetActive(true);
    }
    
    public void RestartGame()
    {
        UnityEngine.SceneManagement.SceneManager.LoadScene(
            UnityEngine.SceneManagement.SceneManager.GetActiveScene().name
        );
    }
}


