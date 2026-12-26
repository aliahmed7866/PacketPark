terraform {
  required_version = "= 1.12.2"
}

variable "seconds" {
  type    = number
  default = 300
}

module "shop" {
  source = "./modules/site"
  ttl    = var.seconds
}

output "name" {
  value = module.shop.hostname
}

output "seconds" {
  value = module.shop.seconds
}
