<?php
use PHPMailer\PHPMailer\PHPMailer;
error_reporting(E_ALL);
ini_set('display_errors', 0);
$msg = '';

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    require 'phpmailer/vendor/autoload.php';

    $recaptchaSecretKey = '6LdDg48pAAAAAAxQ8O7GZvXYgDJxxxxTS2GD8FBDGFU8'; // Replace with your reCAPTCHA secret key
    $recaptchaResponse = $_POST['g-recaptcha-response'];

    // Verify reCAPTCHA response
    $url = "https://www.google.com/recaptcha/api/siteverify";
    $data = [
        'secret' => $recaptchaSecretKey,
        'response' => $recaptchaResponse
    ];
    $options = [
        'http' => [
            'header' => "Content-type: application/x-www-form-urlencoded\r\n",
            'method' => 'POST',
            'content' => http_build_query($data)
        ]
    ];
    $context = stream_context_create($options);
    $response = file_get_contents($url, false, $context);
    $responseData = json_decode($response);

    // if (!$responseData->success && $responseData->score < 0.9) {
    if (!$responseData->success || $responseData->score < 0.7) {
        // Redirect or handle error if reCAPTCHA verification fails
        header("Location: https://www.branex.ae/validation-error/");
        exit();
    } else {
        
        // ---------------------------
        // Get Client Info
        // ---------------------------
        if (!empty($_SERVER['HTTP_X_FORWARDED_FOR'])) {
            $ipList = explode(',', $_SERVER['HTTP_X_FORWARDED_FOR']);
            $client_ip = trim($ipList[0]);
        } else {
            $client_ip = $_SERVER['REMOTE_ADDR'] ?? 'Unknown';
        }

        $user_agent = $_SERVER['HTTP_USER_AGENT'] ?? 'Unknown';
  
        $mail = new PHPMailer;
        $mail->isSMTP();
        $mail->Host = 'smtp.bizmail.yahoo.com';
        $mail->Port = 587;
        $mail->SMTPDebug = 0;
        $mail->SMTPAuth = true;
        $mail->Username = 'form@branex.ae';
        $mail->Password = 'xxxxxxxxxxx';
        $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS; // Enable TLS encryption, `ssl` also accepted
        $mail->setFrom('form@branex.ae', 'Branex');
        $mail->addAddress('info@branex.ae', 'Branex');
    
        // if ($mail->addReplyTo($_POST['email'], $_POST['name'])) {
            $mail->Subject = 'Discuss Your Project';
            $mail->isHTML(false);
            $mail->Body = <<<EOT
                Name: {$_POST['name']}
                Email: {$_POST['email']}
                Phone: {$_POST['phone']}
                Interest: {$_POST['interest']}
                Message: {$_POST['message']}
                Page URL: {$_POST['page_url']}
                
                IP Address: {$client_ip}
                User Agent: {$user_agent}
EOT;
            // Set the content type and charset
            $mail->ContentType = 'text/plain';
            $mail->CharSet = 'UTF-8';
            if (!$mail->send()) {
            echo "<span style='color:red'>Sorry, something went wrong.</span>";
            
            } else {
            
            echo "<span style='color:#fff'>Message sent successfully</span>";

}
        // }
    }
}
?>