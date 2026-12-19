#include "../driver.h"

#include "ft_stock_str.h"

struct s_stock_str	*ft_strs_to_tab(int ac, char **av);

int	main(int argc, char **argv)
{
	INPUTS("first", "", "third word");
	t_stock_str	*tab = ft_strs_to_tab(n_in, in);
	int			i;

	for (i = 0; tab[i].str; i++)
	{
		printf("[%d] size %d, str ", i, tab[i].size);
		show(tab[i].str);
		printf(", copy ");
		show(tab[i].copy);
		printf(" (%s)\n", tab[i].copy != tab[i].str && !strcmp(tab[i].copy, tab[i].str) ? "a real copy" : "NOT a copy");
		free(tab[i].copy);
	}
	printf("%d elements, then str = NULL\n", i);
	free(tab);
	return (0);
}
