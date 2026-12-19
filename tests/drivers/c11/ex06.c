#include "../driver.h"

void	ft_sort_string_tab(char **tab);

int	main(int argc, char **argv)
{
	INPUTS("pear", "Apple", "banana", "apple", "", "b");
	char	**t = calloc(n_in + 1, sizeof(char *));

	memcpy(t, in, n_in * sizeof(char *));
	ft_sort_string_tab(t);
	for (int i = 0; t[i]; i++)
	{
		show(t[i]);
		printf("\n");
	}
	free(t);
	return (0);
}
