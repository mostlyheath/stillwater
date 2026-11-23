local M = {}

local defaults = {
  italic_comments = false,
  transparent = false,
}

M.options = vim.deepcopy(defaults)

function M.setup(options)
  M.options = vim.tbl_deep_extend("force", vim.deepcopy(defaults), options or {})
end

function M.load(variant)
  local suffix = (variant == "light" or variant == "deep") and "-" .. variant or ""
  local colors = require("stillwater.palette" .. suffix:gsub("-", "_"))

  if vim.g.colors_name then
    vim.cmd.highlight("clear")
  end
  -- Clear the old name so a background change does not reload it.
  vim.g.colors_name = nil
  vim.o.background = variant == "light" and "light" or "dark"
  vim.o.termguicolors = true
  vim.g.colors_name = "stillwater" .. suffix
  for group, spec in pairs(require("stillwater.highlights")(colors, M.options)) do
    vim.api.nvim_set_hl(0, group, spec)
  end
  for index = 0, 15 do
    vim.g["terminal_color_" .. index] = colors.ansi[index + 1]
  end
end

return M
