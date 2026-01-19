using UnityEngine;

public class RobotController : MonoBehaviour
{
    [Header("Movement")]
    public float speed = 5f;
    public float jumpPower = 15f;
    
    [Header("Combat")]
    public GameObject bulletPrefab;
    public Transform firePoint;
    public float shootCooldown = 0.2f;
    
    [Header("Visual")]
    public SpriteRenderer spriteRenderer;
    public Animator animator;
    
    private Rigidbody2D rb;
    private bool isGrounded;
    private float shootTimer;
    private int direction = 1; // 1 = right, -1 = left
    private float health = 100f;
    private float maxHealth = 100f;
    
    void Start()
    {
        rb = GetComponent<Rigidbody2D>();
        if (spriteRenderer == null)
            spriteRenderer = GetComponent<SpriteRenderer>();
    }
    
    void Update()
    {
        HandleInput();
        HandleShooting();
        UpdateDirection();
    }
    
    void HandleInput()
    {
        // Horizontal movement
        float horizontal = Input.GetAxis("Horizontal");
        rb.velocity = new Vector2(horizontal * speed, rb.velocity.y);
        
        // Jump
        if (Input.GetButtonDown("Jump") && isGrounded)
        {
            rb.velocity = new Vector2(rb.velocity.x, jumpPower);
        }
        
        // Shooting
        if (Input.GetButtonDown("Fire1"))
        {
            Shoot();
        }
    }
    
    void HandleShooting()
    {
        if (shootTimer > 0)
        {
            shootTimer -= Time.deltaTime;
        }
    }
    
    void Shoot()
    {
        if (shootTimer <= 0 && bulletPrefab != null && firePoint != null)
        {
            GameObject bullet = Instantiate(bulletPrefab, firePoint.position, firePoint.rotation);
            Bullet bulletScript = bullet.GetComponent<Bullet>();
            if (bulletScript != null)
            {
                bulletScript.SetDirection(direction);
            }
            shootTimer = shootCooldown;
        }
    }
    
    void UpdateDirection()
    {
        if (rb.velocity.x > 0.1f)
        {
            direction = 1;
            if (spriteRenderer != null)
                spriteRenderer.flipX = false;
        }
        else if (rb.velocity.x < -0.1f)
        {
            direction = -1;
            if (spriteRenderer != null)
                spriteRenderer.flipX = true;
        }
    }
    
    void OnCollisionEnter2D(Collision2D collision)
    {
        if (collision.gameObject.CompareTag("Ground"))
        {
            isGrounded = true;
        }
    }
    
    void OnCollisionExit2D(Collision2D collision)
    {
        if (collision.gameObject.CompareTag("Ground"))
        {
            isGrounded = false;
        }
    }
    
    public void TakeDamage(float damage)
    {
        health -= damage;
        if (health <= 0)
        {
            Die();
        }
    }
    
    void Die()
    {
        // Death logic - explosion, game over, etc.
        Debug.Log("Robot destroyed!");
        // Add explosion effect here
    }
    
    public float GetHealth()
    {
        return health;
    }
    
    public float GetMaxHealth()
    {
        return maxHealth;
    }
}


