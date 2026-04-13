<?php
header('Content-Type: application/json');

$method = $_SERVER['REQUEST_METHOD'];
$path = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
$path = str_replace('/api', '', $path);
$path = strtok($path, '?');

// Define routes
if ($method === 'POST' && $path === '/documents/upload') {
    require_once __DIR__ . '/src/handlers/UploadHandler.php';
    use App\Handlers\UploadHandler;
    
    $handler = new UploadHandler();
    $handler->handle($_POST, $_FILES);
    
} elseif ($method === 'GET' && $path === '/documents') {
    require_once __DIR__ . '/src/handlers/DocumentFilter.php';
    use App\Handlers\DocumentFilter;
    
    $filter = new DocumentFilter();
    $documents = $filter->filter($_GET);
    http_response_code(200);
    echo json_encode($documents);
    
} elseif ($method === 'GET' && preg_match('#^/documents/([a-zA-Z0-9_-]+)/file$#', $path, $matches)) {
    require_once __DIR__ . '/src/handlers/FileHandler.php';
    use App\Handlers\FileHandler;
    
    $docId = $matches[1];
    $handler = new FileHandler();
    $handler->serve($docId);
    
} else {
    http_response_code(404);
    echo json_encode(['error' => 'Endpoint not found']);
}
?>

