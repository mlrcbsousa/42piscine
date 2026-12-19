#include "../driver.h"

#include "ft_list.h"

/* Given with the exercises after the first. */
__attribute__((weak)) t_list	*ft_create_elem(void *data)
{
	t_list	*e = malloc(sizeof(t_list));

	e->data = data;
	e->next = NULL;
	return (e);
}

__attribute__((unused)) static t_list	*from(int n, char **s)
{
	t_list	*head = NULL, **tail = &head;

	for (int i = 0; i < n; i++)
	{
		*tail = ft_create_elem(s[i]);
		tail = &(*tail)->next;
	}
	return (head);
}

__attribute__((unused)) static void	print(const char *label, t_list *l)
{
	printf("%s[", label);
	for (t_list *e = l; e; e = e->next)
		printf(e == l ? "%s" : ", %s", (char *)e->data);
	printf("]\n");
}

__attribute__((unused)) static void	release(t_list *l)
{
	while (l)
	{
		t_list	*n = l->next;

		free(l);
		l = n;
	}
}

void	ft_list_remove_if(t_list **begin_list, void *data_ref, int (*cmp)(), void (*free_fct)(void *));

/* the first input is the reference; LeakSanitizer checks every removed element is freed */
int	main(int argc, char **argv)
{
	INPUTS("x", "x", "a", "x", "b", "x", "x");
	t_list	*l = NULL, **tail = &l;

	for (int i = 1; i < n_in; i++)
	{
		*tail = ft_create_elem(strdup(in[i]));
		tail = &(*tail)->next;
	}
	print("", l);
	ft_list_remove_if(&l, in[0], strcmp, free);
	print("without x: ", l);
	for (t_list *e = l; e; e = e->next)
		free(e->data);
	release(l);
	return (0);
}
