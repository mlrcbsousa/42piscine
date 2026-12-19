#include "../driver.h"

#include "ft_stock_str.h"

void	ft_show_tab(struct s_stock_str *par);

int	main(int argc, char **argv)
{
	INPUTS("first", "", "third word");
	t_stock_str	*tab = calloc(n_in + 1, sizeof(*tab));

	for (int i = 0; i < n_in; i++)
		tab[i] = (t_stock_str){(int)strlen(in[i]), in[i], strdup(in[i])};
	ft_show_tab(tab);
	for (int i = 0; i < n_in; i++)
		free(tab[i].copy);
	free(tab);
	return (0);
}
