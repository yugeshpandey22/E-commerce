<?php
/**
 * NeoStore API - Delete Product
 * Place this file in C:/xampp/htdocs/api/delete_product.php
 */

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");
header("Access-Control-Allow-Methods: POST");
header("Content-Type: application/json; charset=UTF-8");

$db_host = 'localhost';
$db_name = 'neostore_db';
$db_user = 'root';
$db_pass = '';

try {
    $conn = new PDO("mysql:host=$db_host;dbname=$db_name", $db_user, $db_pass);
    $conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    
    $data = json_decode(file_get_contents("php://input"));
    
    if(!empty($data->id)) {
        $stmt = $conn->prepare("DELETE FROM products WHERE id = :id");
        $stmt->bindParam(':id', $data->id);
        
        if($stmt->execute()) {
            echo json_encode(["success" => true, "message" => "Product deleted"]);
        } else {
            echo json_encode(["success" => false, "message" => "Delete failed"]);
        }
    } else {
        echo json_encode(["success" => false, "message" => "ID not provided"]);
    }

} catch(PDOException $e) {
    echo json_encode(["success" => false, "message" => $e->getMessage()]);
}
?>
