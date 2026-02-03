
// Prevents additional console window on Windows in release
#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

use tauri::{Manager, WebviewUrl, WebviewWindowBuilder};

#[tauri::command]
fn create_mask_window(
    app: tauri::AppHandle,
    x: f64,
    y: f64,
    width: f64,
    height: f64,
) -> Result<String, String> {
    let timestamp = std::time::SystemTime::now()
        .duration_since(std::time::UNIX_EPOCH)
        .unwrap()
        .as_millis();
    
    let label = format!("mask_{}", timestamp);
    
    WebviewWindowBuilder::new(
        &app,
        &label,
        WebviewUrl::App("index.html".into())
    )
    .title("BlindSpot Mask")
    .inner_size(width, height)
    .position(x, y)
    .decorations(false)
    .transparent(true)
    .always_on_top(true)
    .resizable(true)
    .build()
    .map_err(|e| e.to_string())?;
    
    Ok(label)
}

#[tauri::command]
fn close_mask_window(app: tauri::AppHandle, label: String) -> Result<(), String> {
    if let Some(window) = app.get_webview_window(&label) {
        window.close().map_err(|e| e.to_string())?;
    }
    Ok(())
}

fn main() {
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .invoke_handler(tauri::generate_handler![
            create_mask_window,
            close_mask_window
        ])
        .run(/// `tauri::generate_context!` is a macro provided by the Tauri framework that generates a
        /// context object used by the Tauri application. This context object contains various
        /// configurations and settings needed for the Tauri application to run properly. It is
        /// typically passed to the `run` method of the `tauri::Builder` to provide the necessary
        /// context for the application to start and function correctly.
        tauri::generate_context!())
        .expect("error while running tauri application");
}
