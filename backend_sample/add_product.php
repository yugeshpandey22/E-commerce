<?php
/**
 * NeoStore API - Add Product
 * Place this file in C:/xampp/htdocs/api/add_product.php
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
    
    // Get posted data
    $data = json_decode(file_get_contents("php://input"));
    
    if(!empty($data->name) && !empty($data->price)) {
        $stmt = $conn->prepare("INSERT INTO products (name, price, category, brand, image, description) VALUES (:name, :price, :category, :brand, :image, :description)");
        
        $stmt->bindParam(':name', $data->name);
        $stmt->bindParam(':price', $data->price);
        $stmt->bindParam(':category', $data->category);
        $stmt->bindParam(':brand', $data->brand);
        $stmt->bindParam(':image', $data->image);
        $stmt->bindParam(':description', $data->description);
        
        if($stmt->execute()) {
            echo json_encode(["success" => true, "message" => "Product added successfully"]);
        } else {
            echo json_encode(["success" => false, "message" => "Unable to add product"]);
        }
    } else {
        echo json_encode(["success" => false, "message" => "Incomplete data"]);
    }

} catch(PDOException $e) {
    echo json_encode(["success" => false, "message" => $e->getMessage()]);
}
?>
