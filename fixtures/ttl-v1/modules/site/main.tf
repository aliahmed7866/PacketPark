variable "ttl" {
  type     = number
  nullable = false
  validation {
    condition     = var.ttl >= 0 && var.ttl <= 86400 && floor(var.ttl) == var.ttl
    error_message = "Use 0 to 86400 whole seconds."
  }
}

resource "terraform_data" "image" {
  input = var.ttl
}

output "hostname" {
  value = "assets.example.com"
}

output "seconds" {
  value = terraform_data.image.output
}
