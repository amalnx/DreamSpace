<?php

header("Content-Type: application/json");

session_set_cookie_params([
    "httponly" => true,
    "secure" => !empty($_SERVER["HTTPS"]) && $_SERVER["HTTPS"] !== "off",
    "samesite" => "Lax",
    "path" => "/"
]);

session_start();

if (isset($_SESSION["user_id"])) {

    echo json_encode([
        "loggedIn" => true,
        "user" => [
            "id" => $_SESSION["user_id"],
            "name" => $_SESSION["user_name"],
            "email" => $_SESSION["user_email"]
        ]
    ]);

} else {

    echo json_encode([
        "loggedIn" => false
    ]);

}

?>