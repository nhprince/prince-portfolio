<?php
/**
 * Smart Contact System Backend
 * Handles portfolio inquiries via Fetch API
 */

// Allow from any origin (Adjust this in production for better security)
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

// Handle preflight OPTIONS request
if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    http_response_code(200);
    exit;
}

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    // Get JSON data from request body
    $json = file_get_contents('php://input');
    $data = json_decode($json, true);

    if (!$data) {
        http_response_code(400);
        echo json_encode(["status" => "error", "message" => "Invalid JSON data."]);
        exit;
    }

    // Sanitize inputs
    $name = isset($data["name"]) ? strip_tags(trim($data["name"])) : '';
    $email = isset($data["email"]) ? filter_var(trim($data["email"]), FILTER_SANITIZE_EMAIL) : '';
    $message = isset($data["message"]) ? strip_tags(trim($data["message"])) : '';

    // Validate inputs
    if (empty($name) || empty($message) || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
        http_response_code(400);
        echo json_encode(["status" => "error", "message" => "Please complete all fields correctly."]);
        exit;
    }

    // Mail settings
    $to = "contact@nhprince.dpdns.org";
    $subject = "New Message from Portfolio: $name";
    
    // Email body
    $email_body = "You have received a new message from your portfolio contact form.\n\n".
                 "Name: $name\n".
                 "Email: $email\n\n".
                 "Message:\n$message\n";

    // Headers
    $headers = "From: contact@nhprince.dpdns.org\r\n";
    $headers .= "Reply-To: $email\r\n";
    $headers .= "X-Mailer: PHP/" . phpversion();

    // Send email
    if (mail($to, $subject, $email_body, $headers)) {
        http_response_code(200);
        echo json_encode(["status" => "success", "message" => "Thank you! Your message has been sent successfully."]);
    } else {
        http_response_code(500);
        echo json_encode(["status" => "error", "message" => "Oops! We encountered a server error. Please try again later or email me directly."]);
    }
} else {
    http_response_code(405);
    echo json_encode(["status" => "error", "message" => "Method Not Allowed"]);
}
?>
