using UnityEngine;

public class Enemy : MonoBehaviour
{
    [Header("Enemy Settings")]
    public float speed = 2f;
    public float health = 50f;
    public float maxHealth = 50f;
    public GameObject bulletPrefab;
    public Transform firePoint;
    public float shootInterval = 2f;
    public float detectionRange = 10f;
    
    private Transform player;
    private float shootTimer;
    private Rigidbody2D rb;
    private SpriteRenderer spriteRenderer;
    
    void Start()
    {
        rb = GetComponent<Rigidbody2D>();
        spriteRenderer = GetComponent<SpriteRenderer>();
        
        // Find player
        GameObject playerObj = GameObject.FindGameObjectWithTag("Player");
        if (playerObj != null)
        {
            player = playerObj.transform;
        }
    }
    
    void Update()
    {
        if (player == null) return;
        
        float distanceToPlayer = Vector2.Distance(transform.position, player.position);
        
        // Move towards player
        if (distanceToPlayer < detectionRange)
        {
            Vector2 direction = (player.position - transform.position).normalized;
            rb.velocity = new Vector2(direction.x * speed, rb.velocity.y);
            
            // Face player
            if (direction.x > 0)
                spriteRenderer.flipX = false;
            else
                spriteRenderer.flipX = true;
            
            // Shoot at player
            if (distanceToPlayer < detectionRange * 0.7f)
            {
                if (shootTimer <= 0)
                {
                    Shoot();
                    shootTimer = shootInterval;
                }
            }
        }
        
        if (shootTimer > 0)
        {
            shootTimer -= Time.deltaTime;
        }
    }
    
    void Shoot()
    {
        if (bulletPrefab != null && firePoint != null)
        {
            GameObject bullet = Instantiate(bulletPrefab, firePoint.position, firePoint.rotation);
            Bullet bulletScript = bullet.GetComponent<Bullet>();
            if (bulletScript != null)
            {
                int dir = spriteRenderer.flipX ? -1 : 1;
                bulletScript.SetDirection(dir);
            }
        }
    }
    
    public void TakeDamage(float damage)
    {
        health -= damage;
        
        // Visual feedback
        if (spriteRenderer != null)
        {
            spriteRenderer.color = Color.red;
            Invoke("ResetColor", 0.1f);
        }
        
        if (health <= 0)
        {
            Die();
        }
    }
    
    void ResetColor()
    {
        if (spriteRenderer != null)
            spriteRenderer.color = Color.white;
    }
    
    void Die()
    {
        // Death effects - explosion, particles, etc.
        Debug.Log("Enemy destroyed!");
        
        // Add explosion effect here
        // Add score increase here
        
        Destroy(gameObject);
    }
}


